PRAGMA foreign_keys = ON;

CREATE TABLE users (
    id_user INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    mail TEXT NOT NULL,
    password TEXT NOT NULL,
    phone_number TEXT,
    img TEXT,
    created_at DATETIME NOT NULL,
    role TEXT NOT NULL
);

CREATE TABLE spaces (
    id_space INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,
    name TEXT NOT NULL,
    room_capacity INTEGER NOT NULL,
    img TEXT,
    status TEXT NOT NULL
);

CREATE TABLE equipments (
    id_equipment INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,
    isAvailable BOOLEAN NOT NULL,
    duration INTEGER,
    id_user INTEGER NOT NULL,
    id_space INTEGER NOT NULL,
    FOREIGN KEY (id_user) REFERENCES users(id_user),
    FOREIGN KEY (id_space) REFERENCES spaces(id_space)
);

CREATE TABLE booking (
    id_booking INTEGER PRIMARY KEY AUTOINCREMENT,
    history BOOLEAN NOT NULL,
    id_user INTEGER NOT NULL,
    id_space INTEGER NOT NULL,
    FOREIGN KEY (id_user) REFERENCES users(id_user),
    FOREIGN KEY (id_space) REFERENCES spaces(id_space)
);

CREATE TABLE notification (
    id_notification INTEGER PRIMARY KEY AUTOINCREMENT,
    date DATE NOT NULL,
    id_user INTEGER NOT NULL,
    id_space INTEGER NOT NULL,
    FOREIGN KEY (id_user) REFERENCES users(id_user),
    FOREIGN KEY (id_space) REFERENCES spaces(id_space)
);
