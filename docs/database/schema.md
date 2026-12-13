# Schéma de la base de données

Base PostgreSQL 16. Script source : [`database/init.sql`](../../database/init.sql).

## Tables

| Table | Contenu |
|---|---|
| `users` | membres et administrateurs (statut PENDING / ACTIVE / INACTIVE) |
| `auth_tokens` | jetons de validation d'email et de réinitialisation du mot de passe |
| `spaces` | postes (DESK) et salles de réunion (MEETING_ROOM), avec leur position sur le plan |
| `equipment` | catalogue des équipements |
| `space_equipment` | équipements présents dans chaque espace |
| `booking_series` | règles des réservations récurrentes |
| `bookings` | réservations (une ligne par créneau) |
| `notifications` | emails de confirmation, de rappel 24h et d'annulation |

## Règles garanties par la base

- Deux réservations confirmées ne peuvent pas se chevaucher sur le même espace (`no_overlapping_bookings`).
- Un poste (DESK) a exactement 1 place ; une salle a au moins 1 place.
- Une réservation finit après avoir commencé ; `cancelled_at` est rempli si et seulement si elle est annulée.
- L'email d'un utilisateur est unique.

## Script complet

```sql
-- schéma de la bdd CoWork'Space (PostgreSQL 16)
-- avec docker c'est lancé tout seul au 1er démarrage du conteneur db
-- sinon : psql -U postgres -d coworkspace -f database/init.sql

-- besoin de ça pour la contrainte qui bloque les résas qui se chevauchent
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- enums
CREATE TYPE user_role         AS ENUM ('MEMBER', 'ADMIN');
CREATE TYPE user_status       AS ENUM ('PENDING', 'ACTIVE', 'INACTIVE');
CREATE TYPE auth_token_type   AS ENUM ('EMAIL_VERIFICATION', 'PASSWORD_RESET');
CREATE TYPE space_type        AS ENUM ('DESK', 'MEETING_ROOM');
CREATE TYPE booking_status    AS ENUM ('CONFIRMED', 'CANCELLED');
CREATE TYPE notification_type AS ENUM ('BOOKING_CONFIRMATION', 'BOOKING_REMINDER', 'BOOKING_CANCELLATION');

-- users
-- PENDING = inscrit mais pas encore validé par un admin
-- INACTIVE = compte désactivé
CREATE TABLE users (
    id                SERIAL       PRIMARY KEY,
    first_name        VARCHAR(100) NOT NULL,
    last_name         VARCHAR(100) NOT NULL,
    email             VARCHAR(255) NOT NULL UNIQUE,
    password_hash     VARCHAR(255) NOT NULL,
    phone             VARCHAR(20),
    image_url         VARCHAR(500),
    role              user_role    NOT NULL DEFAULT 'MEMBER',
    status            user_status  NOT NULL DEFAULT 'PENDING',
    email_verified_at TIMESTAMPTZ,
    created_at        TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at        TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- tokens pour valider l'email et pour le mdp oublié
-- on garde que le hash, pas le token envoyé par mail
CREATE TABLE auth_tokens (
    id         SERIAL          PRIMARY KEY,
    user_id    INTEGER         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type       auth_token_type NOT NULL,
    token_hash VARCHAR(255)    NOT NULL UNIQUE,
    expires_at TIMESTAMPTZ     NOT NULL,
    used_at    TIMESTAMPTZ,
    created_at TIMESTAMPTZ     NOT NULL DEFAULT now()
);

CREATE INDEX idx_auth_tokens_user ON auth_tokens (user_id);

-- postes (DESK) et salles de réunion
-- position_x/y + width/height = où c'est sur le plan
-- is_available à false si l'espace est hors service
-- libre/occupé on le calcule avec les résas, pas besoin de colonne
CREATE TABLE spaces (
    id           SERIAL       PRIMARY KEY,
    name         VARCHAR(100) NOT NULL UNIQUE,
    type         space_type   NOT NULL,
    capacity     INTEGER      NOT NULL,
    description  TEXT,
    image_url    VARCHAR(500),
    position_x   INTEGER      NOT NULL DEFAULT 0,
    position_y   INTEGER      NOT NULL DEFAULT 0,
    width        INTEGER      NOT NULL DEFAULT 1,
    height       INTEGER      NOT NULL DEFAULT 1,
    is_available BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT chk_spaces_capacity CHECK (capacity > 0),
    CONSTRAINT chk_spaces_desk_capacity CHECK (type <> 'DESK' OR capacity = 1),
    CONSTRAINT chk_spaces_size CHECK (width > 0 AND height > 0)
);

-- liste des équipements (vidéoproj, écran, whiteboard...)
-- table de liaison avec spaces pour pouvoir filtrer par équipement
CREATE TABLE equipment (
    id          SERIAL       PRIMARY KEY,
    name        VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE space_equipment (
    space_id     INTEGER NOT NULL REFERENCES spaces(id)    ON DELETE CASCADE,
    equipment_id INTEGER NOT NULL REFERENCES equipment(id) ON DELETE CASCADE,
    quantity     INTEGER NOT NULL DEFAULT 1,
    PRIMARY KEY (space_id, equipment_id),
    CONSTRAINT chk_space_equipment_quantity CHECK (quantity > 0)
);

CREATE INDEX idx_space_equipment_equipment ON space_equipment (equipment_id);

-- résas récurrentes (genre tous les mardis 9h-12h)
-- la série garde la règle, et chaque date est une ligne dans bookings
-- avec series_id -> on peut modifier/annuler une seule date
-- day_of_week : 1 = lundi, 7 = dimanche
CREATE TABLE booking_series (
    id          SERIAL       PRIMARY KEY,
    user_id     INTEGER      NOT NULL REFERENCES users(id)  ON DELETE CASCADE,
    space_id    INTEGER      NOT NULL REFERENCES spaces(id) ON DELETE CASCADE,
    title       VARCHAR(150),
    day_of_week SMALLINT     NOT NULL,
    start_time  TIME         NOT NULL,
    end_time    TIME         NOT NULL,
    start_date  DATE         NOT NULL,
    end_date    DATE         NOT NULL,
    is_private  BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT chk_series_day CHECK (day_of_week BETWEEN 1 AND 7),
    CONSTRAINT chk_series_time CHECK (end_time > start_time),
    CONSTRAINT chk_series_dates CHECK (end_date >= start_date)
);

-- réservations
-- l'historique c'est juste les résas avec end_at dans le passé
-- no_overlapping_bookings : impossible d'avoir 2 résas confirmées
-- sur le même espace en même temps (le souci qu'ils avaient avec Excel)
CREATE TABLE bookings (
    id           SERIAL         PRIMARY KEY,
    user_id      INTEGER        NOT NULL REFERENCES users(id)  ON DELETE CASCADE,
    space_id     INTEGER        NOT NULL REFERENCES spaces(id) ON DELETE CASCADE,
    series_id    INTEGER        REFERENCES booking_series(id)  ON DELETE CASCADE,
    title        VARCHAR(150),
    start_at     TIMESTAMPTZ    NOT NULL,
    end_at       TIMESTAMPTZ    NOT NULL,
    status       booking_status NOT NULL DEFAULT 'CONFIRMED',
    is_private   BOOLEAN        NOT NULL DEFAULT FALSE,
    cancelled_at TIMESTAMPTZ,
    created_at   TIMESTAMPTZ    NOT NULL DEFAULT now(),
    updated_at   TIMESTAMPTZ    NOT NULL DEFAULT now(),
    CONSTRAINT chk_bookings_period CHECK (end_at > start_at),
    CONSTRAINT chk_bookings_cancelled CHECK ((status = 'CANCELLED') = (cancelled_at IS NOT NULL)),
    CONSTRAINT no_overlapping_bookings EXCLUDE USING gist (
        space_id WITH =,
        tstzrange(start_at, end_at) WITH &&
    ) WHERE (status = 'CONFIRMED')
);

CREATE INDEX idx_bookings_user_start  ON bookings (user_id, start_at);
CREATE INDEX idx_bookings_space_start ON bookings (space_id, start_at);
CREATE INDEX idx_bookings_series      ON bookings (series_id);

-- notifs par mail : confirmation, rappel 24h avant, annulation
-- sent_at null = pas encore envoyé
CREATE TABLE notifications (
    id         SERIAL            PRIMARY KEY,
    user_id    INTEGER           NOT NULL REFERENCES users(id)    ON DELETE CASCADE,
    booking_id INTEGER           REFERENCES bookings(id)          ON DELETE SET NULL,
    type       notification_type NOT NULL,
    subject    VARCHAR(255)      NOT NULL,
    message    TEXT              NOT NULL,
    is_read    BOOLEAN           NOT NULL DEFAULT FALSE,
    sent_at    TIMESTAMPTZ,
    created_at TIMESTAMPTZ       NOT NULL DEFAULT now()
);

CREATE INDEX idx_notifications_user    ON notifications (user_id, created_at);
CREATE INDEX idx_notifications_booking ON notifications (booking_id);
```
