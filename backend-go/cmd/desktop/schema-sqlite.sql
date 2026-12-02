CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name    TEXT NOT NULL,   -- Prénom
    last_name     TEXT NOT NULL,   -- Nom
    password      TEXT NOT NULL,   -- Mot de passe (hash)
    email         TEXT NOT NULL UNIQUE,  -- Adresse e-mail
    role          TEXT NOT NULL,   -- Rôle
    token         TEXT,            -- Jeton de connexion
    refresh_token TEXT,            -- Jeton de rafraîchissement
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,  -- Date de création
    updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP   -- Date de mise à jour
);

CREATE TRIGGER IF NOT EXISTS users_set_updated_at
AFTER UPDATE ON users
FOR EACH ROW
WHEN NEW.updated_at = OLD.updated_at
BEGIN
    UPDATE users SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;

drop table item;

CREATE TABLE IF NOT EXISTS item (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,  -- Identifiant unique
    title     TEXT,    -- Titre (max 100)
    text      TEXT,    -- Description (max 2000)
    state     TEXT,    -- Etat (max 15)
    display   TEXT,    -- Affichage par défaut (check/sample/story/rule/sample/question/...)
    parent_id INTEGER, -- Item parent
    next_id   INTEGER -- Item suivant
);

CREATE INDEX IF NOT EXISTS idx_item_parent ON item(parent_id);

CREATE TABLE IF NOT EXISTS file (
    name        TEXT PRIMARY KEY,
    platform    TEXT NOT NULL
        CHECK (platform IN ('desktop', 'browser')),
    opened_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    saved_at    TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_file_opened_at
    ON file(opened_at DESC);