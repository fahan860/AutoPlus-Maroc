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
//   node src/db/migrate.js --baseline <fichier> enregistre <fichier> et tous ceux qui le
//                                               precedent comme appliques, sans les executer

const fs = require('fs');
const path = require('path');

const MIGRATIONS_DIR = path.join(__dirname, '..', '..', 'migrations');
// Cle arbitraire mais fixe, propre a AUTO+ (doit rester la meme pour toutes les instances).
const MIGRATION_LOCK_KEY = 727001;
// Table creee par la premiere migration : sa presence sans aucune migration enregistree
// signale une base migree a la main.
const TABLE_TEMOIN = 'public.garages';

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
            'Enregistrer l\'existant une fois : node src/db/migrate.js --baseline 009_agent_conversations.sql'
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
        throw new Error(`echec de ${file} : ${err.message}`);
      }
      log(`applique : ${file}`);
      applied.push(file);
    }
    log(`termine : ${applied.length} applique(s), ${skipped.length} ignore(s)`);
    return { applied, skipped };
  });
}

async function baseline(pool, upTo) {
  const files = listMigrationFiles();
  if (!files.includes(upTo)) {
    throw new Error(`fichier inconnu pour --baseline : ${upTo}`);
  }
  return withLock(pool, async (client) => {
    const recorded = [];
    await client.query('BEGIN');
    try {
      for (const file of files.filter((f) => f <= upTo)) {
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

module.exports = { migrate, baseline, MIGRATION_LOCK_KEY };

if (require.main === module) {
  require('dotenv').config();
  const { pool } = require('../db.js');
  const args = process.argv.slice(2);
  const i = args.indexOf('--baseline');
  const run = i >= 0 ? baseline(pool, args[i + 1]) : migrate(pool);
  run
    .then(() => pool.end())
    .catch(async (err) => {
      console.error(`[migrate] ERREUR : ${err.message}`);
      await pool.end().catch(() => {});
      process.exit(1);
    });
}
