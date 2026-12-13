-- données de test, à lancer après init.sql
-- mdp du compte : Password123!

SET timezone = 'Europe/Paris';

-- un membre pour tester
INSERT INTO users (first_name, last_name, email, password_hash, phone, role, status, email_verified_at)
VALUES ('Alice', 'Martin', 'alice.martin@example.com',
        '$2b$10$Yg5yasUPhO20oFOQDJSYY.3YRYCktcRLm6ZFhq2.bx8P4kvbySQcy',
        '0611223344', 'MEMBER', 'ACTIVE', now());

-- une salle
INSERT INTO spaces (name, type, capacity, description, position_x, position_y, width, height)
VALUES ('Salle Atlas', 'MEETING_ROOM', 12, 'Grande salle pour ateliers et présentations', 0, 0, 6, 4);

-- le vidéoproj de la salle Atlas
INSERT INTO equipment (name, description)
VALUES ('Vidéoprojecteur', 'Vidéoprojecteur HDMI');

INSERT INTO space_equipment (space_id, equipment_id, quantity)
VALUES (1, 1, 1);

-- résa pour demain 9h-11h (date calculée pour toujours être dans le futur)
INSERT INTO bookings (user_id, space_id, title, start_at, end_at)
VALUES (1, 1, 'Atelier design', CURRENT_DATE + 1 + TIME '09:00', CURRENT_DATE + 1 + TIME '11:00');

-- mail de confirmation de la résa
INSERT INTO notifications (user_id, booking_id, type, subject, message, sent_at)
VALUES (1, 1, 'BOOKING_CONFIRMATION',
        'Réservation confirmée : Salle Atlas',
        'Votre réservation de Salle Atlas demain de 09:00 à 11:00 est confirmée.',
        now());
