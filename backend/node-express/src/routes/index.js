import { Router } from 'express';
import { pool } from '../config/database.js';
import authRoutes from './auth.routes.js';
import spaceRoutes from './spaces.routes.js';
import bookingRoutes from './bookings.routes.js';
import adminRoutes from './admin.routes.js';

const router = Router();

router.get('/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.json({ status: 'ok', database: 'ok' });
  } catch {
    return res.status(503).json({ status: 'error', database: 'unavailable' });
  }
});
router.use(authRoutes, spaceRoutes, bookingRoutes, adminRoutes);

export default router;
