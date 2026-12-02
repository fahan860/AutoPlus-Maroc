---
name: nouvelle-migration
description: Créer une migration de base de données AUTO+ (nouvelle table, colonne, index, contrainte) au bon numéro, idempotente, et l'appliquer en local. À utiliser pour tout changement de schéma PostgreSQL.
---
# Nouvelle migration

1. Liste `api/migrations/` et prends le numéro suivant sur 3 chiffres (après `009_…` vient `010_…`). Nom : `NNN_verbe_objet.sql` en snake_case, ex. `010_add_funnel_events.sql`.
2. Ne modifie jamais une migration existante, même pour corriger une faute : crée-en une nouvelle.
3. Écris du SQL idempotent :
   - `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`
   - `ALTER TABLE … ADD COLUMN IF NOT EXISTS`
   - contraintes et types dans un bloc `DO $$ BEGIN … EXCEPTION WHEN duplicate_object THEN NULL; END $$;`
   - en tête, un commentaire de 2 lignes : pourquoi cette migration, et quelle fonctionnalité l'utilise.
4. Données personnelles (téléphone, e-mail…) : colonne chiffrée + colonne de hachage, comme dans `005_encrypt_pii.sql`. Jamais en clair.
5. Arrête l'API avant d'écrire le fichier (`docker compose stop api`) et ne la démarre pas pendant l'écriture : elle applique au démarrage tout fichier de `api/migrations/`, même à moitié écrit, et ne le rejoue jamais.
6. Une fois le fichier terminé, teste-le sur une base neuve (attendu : toutes les migrations appliquées, la nouvelle comprise, sans erreur) :
   ```powershell
   docker exec autoplus-db psql -q -U autoplus -d autoplus -c 'DROP DATABASE IF EXISTS autoplus_mig'
   docker exec autoplus-db psql -q -U autoplus -d autoplus -c 'CREATE DATABASE autoplus_mig TEMPLATE template0'
   docker compose run --rm --no-deps -T api sh -c 'DATABASE_URL=${DATABASE_URL%/*}/autoplus_mig node src/db/migrate.js'
   docker exec autoplus-db psql -q -U autoplus -d autoplus -c 'DROP DATABASE autoplus_mig'
   ```
   La base neuve est sans données : relis la migration en pensant aux lignes déjà présentes (`NOT NULL`, `UNIQUE`).
7. Démarre l'API et vérifie `1 applique(s)` dans les logs :
   ```powershell
   docker compose start api
   docker compose logs --tail 20 api
   ```
   Une migration appliquée ne se modifie plus : une correction = une nouvelle migration.
8. Mets à jour le code qui l'utilise (`api/src/routes/…`) et, si le schéma change le nombre de migrations, la ligne « Migrations de base » du `RAPPORT_AVANCEMENT.md`.
9. Indique la migration dans la description de la PR : elle s'applique seule au prochain démarrage de l'API.
