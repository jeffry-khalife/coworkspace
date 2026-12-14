import cors from 'cors';
import { env } from './environment.js';

export const corsMiddleware = cors({ origin: env.clientUrl });
