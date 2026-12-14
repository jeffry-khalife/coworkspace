import bcrypt from 'bcryptjs';
import { createHash, randomBytes } from 'node:crypto';

export const hashPassword = (password) => bcrypt.hash(password, 10);
export const comparePassword = (password, hash) => bcrypt.compare(password, hash);
export const createToken = () => randomBytes(24).toString('hex');
export const hashToken = (token) => createHash('sha256').update(String(token)).digest('hex');
