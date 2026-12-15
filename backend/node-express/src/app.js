import express from 'express';
import { corsMiddleware } from './config/cors.js';
import { errorHandler } from './middlewares/error.middleware.js';
import routes from './routes/index.js';

const app = express();
app.use(corsMiddleware);
app.use(express.json());
app.use('/api', routes);
app.use((_req, res) => res.status(404).json({ error: 'Route introuvable.' }));
app.use(errorHandler);

export default app;
