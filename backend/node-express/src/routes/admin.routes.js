import { Router } from 'express';
import { pool } from '../config/database.js';
import { auth } from '../middlewares/auth.middleware.js';
import { admin } from '../middlewares/admin.middleware.js';
import { validateId } from '../middlewares/validate.middleware.js';
import { httpError } from '../utils/apiResponse.js';

const router = Router();
router.param('id', validateId);

router.get('/admin/summary', auth, admin, async (_req, res, next) => {
  try {
    const result = await pool.query(
      `WITH week AS (
         SELECT * FROM bookings WHERE status = 'CONFIRMED'
           AND start_at >= date_trunc('week', now()) AND start_at < date_trunc('week', now()) + INTERVAL '7 days'
       ), active_spaces AS (SELECT COUNT(*) AS n FROM spaces WHERE is_available)
       SELECT
         (SELECT COUNT(*) FROM bookings WHERE status = 'CONFIRMED' AND start_at::date = CURRENT_DATE)::int AS today,
         (SELECT COUNT(*) FROM week)::int AS week,
         (SELECT n FROM active_spaces)::int AS spaces,
         COALESCE(ROUND(100.0 * (SELECT COUNT(DISTINCT space_id) FROM week) / NULLIF((SELECT n FROM active_spaces), 0)), 0)::int AS occupancy`
    );
    return res.json(result.rows[0]);
  } catch (error) { return next(error); }
});

router.get('/admin/users', auth, admin, async (_req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT id, email, first_name, last_name, status = 'ACTIVE' AS active, email_verified_at IS NOT NULL AS email_verified
       FROM users WHERE role = 'MEMBER' ORDER BY created_at DESC, id DESC`
    );
    return res.json(result.rows);
  } catch (error) { return next(error); }
});

router.patch('/admin/users/:id', auth, admin, async (req, res, next) => {
  try {
    const active = Boolean(req.body.active);
    if (!active && Number(req.params.id) === req.user.id) {
      throw httpError(400, 'Vous ne pouvez pas désactiver votre propre compte.');
    }
    const result = await pool.query(
      `UPDATE users SET status = $1, updated_at = now() WHERE id = $2 RETURNING id, status = 'ACTIVE' AS active`,
      [active ? 'ACTIVE' : 'INACTIVE', req.params.id]
    );
    if (!result.rowCount) throw httpError(404, 'Membre introuvable.');
    return res.json(result.rows[0]);
  } catch (error) { return next(error); }
});

router.delete('/admin/users/:id', auth, admin, async (req, res, next) => {
  try {
    const result = await pool.query(
      `DELETE FROM users WHERE id = $1 AND role = 'MEMBER' RETURNING id`,
      [req.params.id]
    );
    if (!result.rowCount) throw httpError(404, 'Membre introuvable.');
    return res.status(204).end();
  } catch (error) { return next(error); }
});

export default router;
