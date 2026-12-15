import { Router } from 'express';
import { pool, withTransaction } from '../config/database.js';
import { auth } from '../middlewares/auth.middleware.js';
import { admin } from '../middlewares/admin.middleware.js';
import { validateId } from '../middlewares/validate.middleware.js';
import { httpError } from '../utils/apiResponse.js';
import { toDbSpaceType } from '../utils/spaceType.js';

const router = Router();
router.param('id', validateId);

const SPACE_SELECT = `
  SELECT s.id, s.name, s.capacity, s.position_x AS map_x, s.position_y AS map_y,
    CASE s.type WHEN 'DESK' THEN 'desk' ELSE 'room' END AS type,
    ARRAY(SELECT e.name FROM space_equipment se JOIN equipment e ON e.id = se.equipment_id
          WHERE se.space_id = s.id ORDER BY e.name) AS equipment,
    EXISTS (SELECT 1 FROM bookings b WHERE b.space_id = s.id AND b.status = 'CONFIRMED'
            AND b.start_at <= now() AND b.end_at > now()) AS occupied
  FROM spaces s`;

router.get('/spaces', async (req, res, next) => {
  try {
    const capacity = Number.parseInt(req.query.capacity, 10) || null;
    const result = await pool.query(
      `${SPACE_SELECT}
       WHERE s.is_available
         AND ($1::space_type IS NULL OR s.type = $1)
         AND ($2::text IS NULL OR $2 = ANY(ARRAY(SELECT e.name FROM space_equipment se
              JOIN equipment e ON e.id = se.equipment_id WHERE se.space_id = s.id)))
         AND ($3::int IS NULL OR s.capacity >= $3)
       ORDER BY s.type, s.name`,
      [toDbSpaceType(req.query.type), req.query.equipment || null, capacity]
    );
    return res.json(result.rows);
  } catch (error) { return next(error); }
});

async function saveSpace(id, body) {
  const { name, type, capacity, equipment = [], mapX, mapY } = body;
  const dbType = toDbSpaceType(type);
  if (!name?.trim() || !dbType || !Number.isInteger(Number(capacity)) || Number(capacity) < 1 || !Array.isArray(equipment)) {
    throw httpError(400, 'Nom, type et capacité positive requis.');
  }
  const names = [...new Set(equipment.map((item) => String(item).trim()).filter(Boolean))];
  const values = [name.trim(), dbType, Number(capacity), Number.parseInt(mapX, 10) || 0, Number.parseInt(mapY, 10) || 0];
  const spaceId = await withTransaction(async (client) => {
    const saved = id
      ? await client.query(
        `UPDATE spaces SET name = $1, type = $2, capacity = $3, position_x = $4, position_y = $5, updated_at = now()
         WHERE id = $6 AND is_available RETURNING id`, [...values, id])
      : await client.query(
        `INSERT INTO spaces (name, type, capacity, position_x, position_y)
         VALUES ($1, $2, $3, $4, $5) RETURNING id`, values);
    if (!saved.rowCount) throw httpError(404, 'Espace introuvable.');
    const savedId = saved.rows[0].id;
    await client.query('DELETE FROM space_equipment WHERE space_id = $1', [savedId]);
    await client.query('INSERT INTO equipment (name) SELECT unnest($1::text[]) ON CONFLICT (name) DO NOTHING', [names]);
    await client.query(
      'INSERT INTO space_equipment (space_id, equipment_id) SELECT $1, id FROM equipment WHERE name = ANY($2::text[])',
      [savedId, names]
    );
    return savedId;
  });
  return (await pool.query(`${SPACE_SELECT} WHERE s.id = $1`, [spaceId])).rows[0];
}

router.post('/spaces', auth, admin, async (req, res, next) => {
  try { return res.status(201).json(await saveSpace(null, req.body)); } catch (error) { return next(error); }
});

router.put('/spaces/:id', auth, admin, async (req, res, next) => {
  try { return res.json(await saveSpace(req.params.id, req.body)); } catch (error) { return next(error); }
});

router.delete('/spaces/:id', auth, admin, async (req, res, next) => {
  try {
    const result = await pool.query(
      'UPDATE spaces SET is_available = FALSE, updated_at = now() WHERE id = $1 AND is_available',
      [req.params.id]
    );
    if (!result.rowCount) throw httpError(404, 'Espace introuvable.');
    return res.status(204).end();
  } catch (error) { return next(error); }
});

export default router;
