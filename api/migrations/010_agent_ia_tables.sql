-- Agent IA et recommandation de garages : tables base_pannes, kb_documents et kb_chunks (pgvector).
-- Structure seulement : les donnees sont chargees par activer-ia.ps1. A executer apres 001..009.

CREATE EXTENSION IF NOT EXISTS vector;

-- Base de pannes (repris a l'identique de data/pannes/schema.sql)
CREATE TABLE IF NOT EXISTS base_pannes (
    id                  SERIAL PRIMARY KEY,
    code                TEXT NOT NULL UNIQUE,      -- ex: 'MOT-01'
    categorie           TEXT NOT NULL,              -- moteur, freins, climatisation, transmission,
                                                      -- electrique, pneus_suspension, direction,
                                                      -- echappement, entretien_courant, carrosserie
    sous_categorie      TEXT,
    titre               TEXT NOT NULL,
    symptomes           TEXT[] NOT NULL,             -- plusieurs formulations client
    causes_possibles    TEXT[] NOT NULL,
    diagnostic_conseil  TEXT NOT NULL,
    urgence             TEXT NOT NULL
                            CHECK (urgence IN ('faible', 'moyenne', 'elevee', 'critique')),
    cout_min_dh         NUMERIC(10, 2),
    cout_max_dh         NUMERIC(10, 2),
    duree_reparation     TEXT,                       -- ex: '30 min', '1-2 jours'
    pieces_concernees   TEXT[],
    marque_specifique   TEXT,                        -- NULL si generique toutes marques
    embedding           vector(1024),                -- intfloat/multilingual-e5-large (prefixe "passage: ")
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_base_pannes_categorie ON base_pannes (categorie);

-- Index HNSW pour la recherche vectorielle (similarite cosinus, adapte aux
-- embeddings de sentence-transformers).
CREATE INDEX IF NOT EXISTS idx_base_pannes_embedding
    ON base_pannes USING hnsw (embedding vector_cosine_ops);

-- Base de connaissance de l'agent (repris a l'identique de ai/db/schema.sql)
-- 1 ligne = 1 entree de connaissance (voir ai/data/processed/kb_corpus_v1.csv).
-- id conserve au format string existant du corpus ('kb-v1-0001', ...) plutot
-- qu'un UUID genere, pour rester traçable 1:1 avec le CSV source.
CREATE TABLE IF NOT EXISTS kb_documents (
    id              TEXT PRIMARY KEY,
    symptome        TEXT NOT NULL,
    vehicule        TEXT NOT NULL,               -- '*' si generique toutes marques
    systeme         TEXT[] NOT NULL,              -- multi-valeurs (KB_SCHEMA.md : liste fermee)
    cause           TEXT NOT NULL,
    explication     TEXT NOT NULL,
    verification    TEXT NOT NULL,
    gravite         TEXT NOT NULL
                        CHECK (gravite IN ('faible', 'moyenne', 'elevee', 'critique')),
    source          TEXT NOT NULL,
    langue          TEXT NOT NULL
                        CHECK (langue IN ('fr', 'ar', 'darija')),
    date_maj        DATE NOT NULL,
    dtc_code        TEXT,                         -- nullable, ex: 'P0301'
    page_source     TEXT,                         -- nullable
    tags            TEXT[],                       -- nullable, multi-valeurs
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_kb_documents_systeme ON kb_documents USING GIN (systeme);
CREATE INDEX IF NOT EXISTS idx_kb_documents_langue ON kb_documents (langue);
CREATE INDEX IF NOT EXISTS idx_kb_documents_gravite ON kb_documents (gravite);
CREATE INDEX IF NOT EXISTS idx_kb_documents_vehicule ON kb_documents (vehicule);

-- N chunks par document (KB_SCHEMA.md : fragments issus de explication +
-- verification). Pour le corpus V1 (entrees courtes, deja atomiques), 1
-- document -> 1 chunk suffit (pas de decoupage supplementaire necessaire) ;
-- la table reste prete pour du multi-chunk si des documents plus longs
-- arrivent (Phase 3 : vrai chunking a revoir a ce moment-la).
CREATE TABLE IF NOT EXISTS kb_chunks (
    id              SERIAL PRIMARY KEY,
    document_id     TEXT NOT NULL REFERENCES kb_documents(id) ON DELETE CASCADE,
    chunk_text      TEXT NOT NULL,
    embedding       vector(1024),                 -- intfloat/multilingual-e5-large (prefixe "passage: ")
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_kb_chunks_document ON kb_chunks (document_id);
CREATE INDEX IF NOT EXISTS idx_kb_chunks_embedding
    ON kb_chunks USING hnsw (embedding vector_cosine_ops);
