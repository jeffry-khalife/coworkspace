import jwt from 'jsonwebtoken';
import { env } from '../config/environment.js';

export const signToken = (user) =>
  jwt.sign({ id: user.id, role: user.role.toLowerCase() }, env.jwtSecret, { expiresIn: '7d' });

export const verifyToken = (token) => jwt.verify(token, env.jwtSecret);
