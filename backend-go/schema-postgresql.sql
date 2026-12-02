create sequence if not exists user_id_seq START 1;
create table if not exists users
(
	id bigint DEFAULT nextval('user_id_seq'::regclass) NOT NULL,
	first_name varchar NOT NULL,
	last_name varchar NOT NULL,
	"password" varchar NOT NULL,
	email varchar NOT NULL,
	"role" varchar NOT NULL,
	"token" varchar NULL,
	refresh_token varchar NULL,
	created_at timestamp DEFAULT CURRENT_TIMESTAMP NULL,
	updated_at timestamp DEFAULT CURRENT_TIMESTAMP NULL,
	CONSTRAINT users_email_key UNIQUE (email),
	CONSTRAINT users_pkey PRIMARY KEY (id)
);
comment on table users is 'Utilisateur';
comment on column users.first_name is 'Prénom';
comment on column users.last_name is 'Nom';
comment on column users.password is 'Mot de passe';
comment on column users.email is 'Adresse e-mail';
comment on column users.role is 'Rôle';
comment on column users.token is 'Jeton de connexion';
comment on column users.refresh_token is 'Jeton de rafraîchissement';
comment on column users.created_at is 'Date de création';
comment on column users.updated_at is 'Date de mise à jour';

create sequence if not exists item_id_seq START 1;

create table if not exists item
(
    title     varchar(100),
    text      varchar(2000),
    state     varchar(15),
		view      text,
    id        bigint primary key default nextval('item_id_seq'::regclass) not null,
    parent_id integer,
    next_id   integer
);

comment on table item is 'Item';
comment on column item.title is 'Titre';
comment on column item.text is 'Description';
comment on column item.state is 'Etat';
comment on column item.display is 'Affichage par défaut (check/sample/story/rule/sample/question/...)';
comment on column item.id is 'Identifiant unique';
comment on column item.parent_id is 'Identifiant de l''item parent';
comment on column item.next_id is 'Identifiant de l''item suivant';

CREATE TABLE if not exists file (
    name        TEXT PRIMARY KEY,
    platform    VARCHAR(10) NOT NULL CHECK (platform IN ('desktop', 'browser')),
    opened_at   TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    saved_at 		TIMESTAMPTZ
);

CREATE INDEX if not exists idx_file_recent
    ON file(opened_at DESC);