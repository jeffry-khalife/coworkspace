INSERT INTO users (
    first_name,
    last_name,
    email,
    password_hash,
    role,
    status,
    email_verified_at
)
VALUES (
    'Admin',
    'CoWorkspace',
    'admin@coworkspace.fr',
    '$2a$10$jbfvTRHVp0lEgF7MSkQWQOnAGO/FS9cj6t60z84RzktW9KM36Pe/i',
    'ADMIN',
    'ACTIVE',
    now()
)
ON CONFLICT (email) DO NOTHING;

INSERT INTO spaces (name, type, capacity, position_x, position_y, width, height)
SELECT
    'Poste ' || lpad(number::text, 2, '0'),
    'DESK',
    1,
    ((number - 1) % 5) * 2,
    ((number - 1) / 5) * 2,
    1,
    1
FROM generate_series(1, 50) AS series(number)
ON CONFLICT (name) DO NOTHING;

INSERT INTO spaces (name, type, capacity, position_x, position_y, width, height)
VALUES
    ('Salle de réunion 1', 'MEETING_ROOM', 6, 12, 0, 2, 2),
    ('Salle de réunion 2', 'MEETING_ROOM', 6, 12, 3, 2, 2),
    ('Salle de réunion 3', 'MEETING_ROOM', 6, 12, 6, 2, 2),
    ('Salle de réunion 4', 'MEETING_ROOM', 6, 12, 9, 2, 2)
ON CONFLICT (name) DO NOTHING;
