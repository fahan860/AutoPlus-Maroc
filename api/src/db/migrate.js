// Runner de migrations : applique api/migrations/*.sql (tries par nom) qui ne sont pas
// encore enregistres dans la table schema_migrations.
//
// - Une transaction par fichier : BEGIN -> SQL -> INSERT schema_migrations -> COMMIT.
//   En cas d'erreur : ROLLBACK, arret, et l'appelant sort avec un code != 0.
// - Verrou pg_advisory_lock autour de tout le processus : deux instances de l'API qui
//   demarrent en meme temps ne migrent jamais en parallele (la 2e attend, puis ne trouve
//   plus rien a appliquer).
// - Les logs donnent le nom des fichiers, jamais leur contenu SQL.
//
// Base deja migree a la main (avant ce runner) : schema_migrations est vide alors que les
// tables existent. Le runner refuse alors de tout rejouer (006 et 008 contiennent des
// UPDATE de donnees) et demande d'enregistrer l'existant une fois :
//   node src/db/migrate.js --baseline 009_agent_conversations.sql
//
// Usage en ligne de commande (depuis api/) :
//   node src/db/migrate.js                      applique les migrations en attente
//   node src/db/migrate.js --baseline 009_agent_conversations.sql
//                                               enregistre 001..009 comme appliquees, sans les
//                                               executer (aucune autre valeur acceptee) ; refuse
//                                               si un element temoin manque en base

const fs = require('fs');
const path = require('path');

const MIGRATIONS_DIR = path.join(__dirname, '..', '..', 'migrations');
// Cle arbitraire mais fixe, propre a AUTO+ (doit rester la meme pour toutes les instances).
const MIGRATION_LOCK_KEY = 727001;
// Table creee par la premiere migration : sa presence sans aucune migration enregistree
// signale une base migree a la main.
const TABLE_TEMOIN = 'public.garages';

// Derniere migration appliquee a la main : seule valeur acceptee par --baseline. S'arreter avant
// ferait rejouer 006 par le runner (tous les e-mails passeraient en « verifie »).
const BASELINE = '009_agent_conversations.sql';
const COMMANDE = 'docker compose run --rm --no-deps api node src/db/migrate.js';

// Elements temoins : ce que chaque migration cree, pour verifier une base migree a la main avant
// de l'enregistrer (pas tout le schema). 010 et suivantes ne passent que par le runner.
const table = (t) => `to_regclass('public.${t}') IS NOT NULL`;
const colonne = (t, c, plus = '') =>
  `EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public'
     AND table_name = '${t}' AND column_name = '${c}' ${plus})`;
const TEMOINS = {
  '001_create_garages.sql': table('garages'),
  '002_create_core_tables.sql': ['users', 'vehicles', 'interventions', 'reviews', 'events'].map(table).join(' AND '),
  '003_add_role_workflow.sql': `${colonne('users', 'garage_statut')} AND ${colonne('users', 'actif')}`,
  '004_email_required.sql': colonne('users', 'email', "AND is_nullable = 'NO'"),
  '005_encrypt_pii.sql': `${colonne('users', 'telephone_hash')} AND ${colonne('users', 'email_hash')}`,
  '006_verification_and_profile_fields.sql': `${colonne('users', 'email_verifie')} AND ${colonne('garages', 'horaires')}`,
  '007_garage_specialites.sql': `${colonne('garages', 'specialites')} AND ${colonne('garages', 'specialites_source')}`,
  '008_moderation_avis.sql': `${colonne('reviews', 'moderation_statut')} AND ${colonne('garages', 'nb_avis_externe')}`,
  '009_agent_conversations.sql': table('agent_conversations'),
};

// Certaines erreurs reseau de pg (AggregateError) ont un message vide : on affiche alors leur code.
function messageErreur(err) {
  return err.message || err.code || String(err);
}

function log(message) {
  console.log(`[migrate] ${message}`);
}

function listMigrationFiles() {
  return fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith('.sql'))
    .sort();
}

async function ensureTrackingTable(client) {
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      filename   TEXT PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);
}

async function appliedSet(client) {
  const { rows } = await client.query('SELECT filename FROM schema_migrations');
  return new Set(rows.map((r) => r.filename));
}

// Execute fn(client) sous le verrou de migration, sur une connexion dediee.
async function withLock(pool, fn) {
  const client = await pool.connect();
  try {
    await client.query('SELECT pg_advisory_lock($1)', [MIGRATION_LOCK_KEY]);
    try {
      await ensureTrackingTable(client);
      return await fn(client);
    } finally {
      await client.query('SELECT pg_advisory_unlock($1)', [MIGRATION_LOCK_KEY]);
    }
  } finally {
    client.release();
  }
}

async function migrate(pool) {
  return withLock(pool, async (client) => {
    const files = listMigrationFiles();
    const done = await appliedSet(client);

    if (done.size === 0) {
      const { rows } = await client.query('SELECT to_regclass($1) IS NOT NULL AS existe', [TABLE_TEMOIN]);
      if (rows[0].existe) {
        throw new Error(
          'base deja migree a la main (schema_migrations vide, table garages presente). ' +
            `Enregistrer l'existant une fois : ${COMMANDE} --baseline ${BASELINE}`
        );
      }
    }

    const applied = [];
    const skipped = [];
    for (const file of files) {
      if (done.has(file)) {
        log(`ignore (deja applique) : ${file}`);
        skipped.push(file);
        continue;
      }
      const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, file), 'utf8');
      try {
        await client.query('BEGIN');
        await client.query(sql);
        await client.query('INSERT INTO schema_migrations (filename) VALUES ($1)', [file]);
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK').catch(() => {});
        throw new Error(`echec de ${file} : ${messageErreur(err)}`);
      }
      log(`applique : ${file}`);
      applied.push(file);
    }
    log(`termine : ${applied.length} applique(s), ${skipped.length} ignore(s)`);
    return { applied, skipped };
  });
}

async function baseline(pool, upTo) {
  if (upTo !== BASELINE) {
    throw new Error(`--baseline n'accepte que ${BASELINE} (recu : ${upTo || 'rien'})`);
  }
  const cibles = Object.keys(TEMOINS);
  return withLock(pool, async (client) => {
    const done = await appliedSet(client);
    const manquantes = [];
    for (const file of cibles.filter((f) => !done.has(f))) {
      const { rows } = await client.query(`SELECT (${TEMOINS[file]}) AS present`);
      if (!rows[0].present) manquantes.push(file);
    }
    if (manquantes.includes('001_create_garages.sql')) {
      throw new Error(`base vide (table garages absente), rien a enregistrer. Lancer : ${COMMANDE}`);
    }
    if (manquantes.length) {
      throw new Error(
        `base incomplete, pas appliquee(s) : ${manquantes.join(', ')}. Rien n'a ete enregistre. ` +
          'Voir README, section Migrations (base incomplete).'
      );
    }
    const recorded = [];
    await client.query('BEGIN');
    try {
      for (const file of cibles) {
        const { rowCount } = await client.query(
          'INSERT INTO schema_migrations (filename) VALUES ($1) ON CONFLICT (filename) DO NOTHING',
          [file]
        );
        log(rowCount ? `enregistre sans execution : ${file}` : `deja enregistre : ${file}`);
        if (rowCount) recorded.push(file);
      }
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK').catch(() => {});
      throw err;
    }
    log(`baseline termine : ${recorded.length} enregistre(s)`);
    return { recorded };
  });
}

module.exports = { migrate, baseline, messageErreur, MIGRATION_LOCK_KEY };

if (require.main === module) {
  require('dotenv').config();
  const { pool } = require('../db.js');
  const args = process.argv.slice(2);
  const i = args.indexOf('--baseline');
  const run = i >= 0 ? baseline(pool, args[i + 1]) : migrate(pool);
  run
    .then(() => pool.end())
    .catch(async (err) => {
      console.error(`[migrate] ERREUR : ${messageErreur(err)}`);
      await pool.end().catch(() => {});
      process.exit(1);
    });
}
