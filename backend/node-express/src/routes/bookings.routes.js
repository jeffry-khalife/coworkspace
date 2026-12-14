import { Router } from 'express';
import { pool, withTransaction } from '../config/database.js';
import { auth } from '../middlewares/auth.middleware.js';
import { validateId } from '../middlewares/validate.middleware.js';
import { httpError } from '../utils/apiResponse.js';
import { isValidBooking, isValidRepeat } from '../utils/bookingRules.js';
import { notifyBooking } from '../utils/notifications.js';

const router = Router();
router.param('id', validateId);

const BOOKING_SELECT = `
  SELECT b.id, b.space_id, b.title, b.start_at AS starts_at, b.end_at AS ends_at,
    lower(b.status::text) AS status, b.is_private, s.name AS space_name
  FROM bookings b JOIN spaces s ON s.id = b.space_id`;

router.get('/bookings', auth, async (req, res, next) => {
  try {
    const result = await pool.query(
      `${BOOKING_SELECT} WHERE $1::boolean OR b.user_id = $2 ORDER BY b.start_at`,
      [req.user.role === 'admin', req.user.id]
    );
    return res.json(result.rows);
  } catch (error) { return next(error); }
});

router.get('/availability', async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT b.id, s.name AS space_name, b.start_at AS starts_at,
         CASE WHEN b.is_private THEN 'Événement privé' ELSE b.title END AS title
       FROM bookings b JOIN spaces s ON s.id = b.space_id
       WHERE b.status = 'CONFIRMED' AND b.start_at >= $1 AND b.start_at < $2
       ORDER BY b.start_at`,
      [req.query.from, req.query.to]
    );
    return res.json(result.rows);
  } catch (error) { return next(error); }
});

async function checkBooking(client, { spaceId, title, startsAt, endsAt }) {
  if (!title?.trim() || !isValidBooking(startsAt, endsAt)) {
    throw httpError(400, 'Choisissez un titre et une période future valide.');
  }
  const space = await client.query('SELECT id FROM spaces WHERE id = $1 AND is_available FOR UPDATE', [spaceId]);
  if (!space.rowCount) throw httpError(404, 'Espace introuvable ou inactif.');
}

router.post('/bookings', auth, async (req, res, next) => {
  try {
    const { spaceId, title, startsAt, endsAt, isPrivate = false, repeatWeeks = 1 } = req.body;
    if (!isValidRepeat(repeatWeeks)) throw httpError(400, 'La répétition doit être comprise entre 1 et 4 semaines.');
    const ids = await withTransaction(async (client) => {
      await checkBooking(client, req.body);
      const series = repeatWeeks > 1
        ? await client.query(
          `INSERT INTO booking_series
             (user_id, space_id, title, day_of_week, start_time, end_time, start_date, end_date, is_private)
           SELECT $1, $2, $3, EXTRACT(ISODOW FROM s)::smallint, s::time, e::time, s::date, s::date + 7 * ($6 - 1), $7
           FROM (SELECT $4::timestamptz AT TIME ZONE 'Europe/Paris' AS s, $5::timestamptz AT TIME ZONE 'Europe/Paris' AS e) p
           RETURNING id`,
          [req.user.id, spaceId, title.trim(), startsAt, endsAt, Number(repeatWeeks), Boolean(isPrivate)])
        : null;
      const created = await client.query(
        `INSERT INTO bookings (user_id, space_id, series_id, title, start_at, end_at, is_private)
         SELECT $1, $2, $3, $4, $5::timestamptz + make_interval(days => 7 * w), $6::timestamptz + make_interval(days => 7 * w), $7
         FROM generate_series(0, $8::int - 1) AS w
         RETURNING id`,
        [req.user.id, spaceId, series?.rows[0].id ?? null, title.trim(), startsAt, endsAt, Boolean(isPrivate), Number(repeatWeeks)]
      );
      return created.rows.map((row) => row.id);
    });
    for (const id of ids) await notifyBooking(id, 'BOOKING_CONFIRMATION');
    const result = await pool.query(`${BOOKING_SELECT} WHERE b.id = ANY($1) ORDER BY b.start_at`, [ids]);
    return res.status(201).json(result.rows);
  } catch (error) { return next(error); }
});

router.put('/bookings/:id', auth, async (req, res, next) => {
  try {
    const { spaceId, title, startsAt, endsAt, isPrivate = false } = req.body;
    await withTransaction(async (client) => {
      await checkBooking(client, req.body);
      const updated = await client.query(
        `UPDATE bookings SET space_id = $1, title = $2, start_at = $3, end_at = $4, is_private = $5, updated_at = now()
         WHERE id = $6 AND user_id = $7 AND status = 'CONFIRMED'`,
        [spaceId, title.trim(), startsAt, endsAt, Boolean(isPrivate), req.params.id, req.user.id]
      );
      if (!updated.rowCount) throw httpError(404, 'Réservation introuvable ou non modifiable.');
    });
    return res.json((await pool.query(`${BOOKING_SELECT} WHERE b.id = $1`, [req.params.id])).rows[0]);
  } catch (error) { return next(error); }
});

router.delete('/bookings/:id', auth, async (req, res, next) => {
  try {
    const result = await pool.query(
      `UPDATE bookings SET status = 'CANCELLED', cancelled_at = now(), updated_at = now()
       WHERE id = $1 AND ($2::boolean OR user_id = $3) AND status = 'CONFIRMED'`,
      [req.params.id, req.user.role === 'admin', req.user.id]
    );
    if (!result.rowCount) throw httpError(404, 'Réservation introuvable.');
    await notifyBooking(req.params.id, 'BOOKING_CANCELLATION');
    return res.status(204).end();
  } catch (error) { return next(error); }
});

export default router;
