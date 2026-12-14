import { Router } from 'express';
import authRoutes from './auth.routes.js';
import spaceRoutes from './spaces.routes.js';
import bookingRoutes from './bookings.routes.js';
import adminRoutes from './admin.routes.js';

const router = Router();

router.get('/health', (_req, res) => res.json({ status: 'ok' }));
router.use(authRoutes, spaceRoutes, bookingRoutes, adminRoutes);

export default router;
