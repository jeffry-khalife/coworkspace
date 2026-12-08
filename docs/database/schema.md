# Schéma de la base de données

Base PostgreSQL. Script source : [`database/init.sql`](../../database/init.sql).

```sql
CREATE TABLE users (
    id_user SERIAL PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    mail TEXT NOT NULL,
    password TEXT NOT NULL,
    phone_number TEXT,
    img TEXT,
    created_at TIMESTAMP NOT NULL,
    role TEXT NOT NULL
);

CREATE TABLE spaces (
    id_space SERIAL PRIMARY KEY,
    type TEXT NOT NULL,
    name TEXT NOT NULL,
    room_capacity INTEGER NOT NULL,
    img TEXT,
    status TEXT NOT NULL
);

CREATE TABLE equipments (
    id_equipment SERIAL PRIMARY KEY,
    type TEXT NOT NULL,
    "isAvailable" BOOLEAN NOT NULL,
    duration INTEGER,
    id_user INTEGER NOT NULL,
    id_space INTEGER NOT NULL,
    FOREIGN KEY (id_user) REFERENCES users(id_user),
    FOREIGN KEY (id_space) REFERENCES spaces(id_space)
);

CREATE TABLE booking (
    id_booking SERIAL PRIMARY KEY,
    history BOOLEAN NOT NULL,
    id_user INTEGER NOT NULL,
    id_space INTEGER NOT NULL,
    FOREIGN KEY (id_user) REFERENCES users(id_user),
    FOREIGN KEY (id_space) REFERENCES spaces(id_space)
);

CREATE TABLE planning (
    id_planning SERIAL PRIMARY KEY,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    status TEXT NOT NULL,
    id_booking INTEGER UNIQUE,
    id_space INTEGER,
    FOREIGN KEY (id_booking) REFERENCES booking(id_booking),
    FOREIGN KEY (id_space) REFERENCES spaces(id_space)
);

CREATE TABLE notification (
    id_notification SERIAL PRIMARY KEY,
    date DATE NOT NULL,
    id_user INTEGER NOT NULL,
    id_space INTEGER NOT NULL,
    FOREIGN KEY (id_user) REFERENCES users(id_user),
    FOREIGN KEY (id_space) REFERENCES spaces(id_space)
);
```
