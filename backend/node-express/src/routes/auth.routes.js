import { Router } from 'express';
import { pool } from '../config/database.js';
import { env } from '../config/environment.js';
import { auth } from '../middlewares/auth.middleware.js';
import { httpError } from '../utils/apiResponse.js';
import { signToken } from '../utils/jwt.js';
import { comparePassword, createToken, hashPassword, hashToken } from '../utils/password.js';
import { sendDemoEmail } from '../utils/notifications.js';

const router = Router();

const USER_FIELDS = 'id, email, first_name, last_name, phone, image_url, role';
const userDto = (row) => ({
  id: row.id,
  email: row.email,
  firstName: row.first_name,
  lastName: row.last_name,
  phone: row.phone || '',
  avatarUrl: row.image_url || '',
  role: row.role.toLowerCase()
});

const orNull = (value) => (typeof value === 'string' && value.trim() ? value.trim() : null);
const appLink = (param, token) => `${env.clientUrl}/?${param}=${token}`;

async function useToken(type, token, update, params = []) {
  const result = await pool.query(
    `WITH token AS (
       UPDATE auth_tokens SET used_at = now()
       WHERE token_hash = $1 AND type = '${type}' AND used_at IS NULL AND expires_at > now()
       RETURNING user_id
     )
     UPDATE users SET ${update}, updated_at = now() WHERE id IN (SELECT user_id FROM token) RETURNING id`,
    [hashToken(token), ...params]
  );
  return result.rowCount > 0;
}

router.post('/auth/register', async (req, res, next) => {
  try {
    const { email, password, firstName, lastName, phone } = req.body;
    if (!email?.trim() || !password || password.length < 8 || !firstName?.trim() || !lastName?.trim()) {
      throw httpError(400, 'Prénom, nom, email et mot de passe (8 caractères minimum) requis.');
    }
    const token = createToken();
    const passwordHash = await hashPassword(password);
    await pool.query(
      `WITH new_user AS (
         INSERT INTO users (email, password_hash, first_name, last_name, phone)
         VALUES ($1, $2, $3, $4, $5) RETURNING id
       )
       INSERT INTO auth_tokens (user_id, type, token_hash, expires_at)
       SELECT id, 'EMAIL_VERIFICATION', $6, now() + INTERVAL '24 hours' FROM new_user`,
      [email.trim().toLowerCase(), passwordHash, firstName.trim(), lastName.trim(), orNull(phone), hashToken(token)]
    );
    const link = appLink('verify', token);
    sendDemoEmail('validation email', email, link);
    return res.status(201).json({
      message: 'Inscription enregistrée. Un administrateur doit également activer votre compte.',
      ...(env.isProduction ? {} : { verificationLink: link })
    });
  } catch (error) { return next(error); }
});

router.post('/auth/verify', async (req, res, next) => {
  try {
    if (!(await useToken('EMAIL_VERIFICATION', req.body.token, 'email_verified_at = COALESCE(email_verified_at, now())'))) {
      throw httpError(400, 'Lien invalide, expiré ou déjà utilisé.');
    }
    return res.json({ message: 'Email vérifié. Votre compte sera actif après validation admin.' });
  } catch (error) { return next(error); }
});

router.post('/auth/login', async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT ${USER_FIELDS}, password_hash, status, email_verified_at FROM users WHERE email = $1`,
      [req.body.email?.trim().toLowerCase()]
    );
    const user = result.rows[0];
    if (!user || !(await comparePassword(req.body.password || '', user.password_hash))) {
      throw httpError(401, 'Email ou mot de passe incorrect.');
    }
    if (!user.email_verified_at) throw httpError(403, 'Email non vérifié : utilisez le lien reçu à l’inscription.');
    if (user.status === 'PENDING') throw httpError(403, 'Compte en attente de validation par un administrateur.');
    if (user.status !== 'ACTIVE') throw httpError(403, 'Ce compte a été désactivé.');
    return res.json({ token: signToken(user), user: userDto(user) });
  } catch (error) { return next(error); }
});

router.post('/auth/forgot-password', async (req, res, next) => {
  try {
    const token = createToken();
    const result = await pool.query(
      `INSERT INTO auth_tokens (user_id, type, token_hash, expires_at)
       SELECT id, 'PASSWORD_RESET', $1, now() + INTERVAL '1 hour' FROM users WHERE email = $2`,
      [hashToken(token), req.body.email?.trim().toLowerCase()]
    );
    if (result.rowCount) {
      const link = appLink('reset', token);
      sendDemoEmail('réinitialisation du mot de passe', req.body.email, link);
      if (!env.isProduction) return res.json({ message: 'Lien de démo envoyé.', resetLink: link });
    }
    return res.json({ message: 'Si cette adresse existe, un lien de réinitialisation a été envoyé.' });
  } catch (error) { return next(error); }
});

router.post('/auth/reset-password', async (req, res, next) => {
  try {
    if (!req.body.password || req.body.password.length < 8) {
      throw httpError(400, 'Le mot de passe doit contenir au moins 8 caractères.');
    }
    const passwordHash = await hashPassword(req.body.password);
    if (!(await useToken('PASSWORD_RESET', req.body.token, 'password_hash = $2', [passwordHash]))) {
      throw httpError(400, 'Lien expiré ou invalide.');
    }
    return res.json({ message: 'Mot de passe modifié.' });
  } catch (error) { return next(error); }
});

router.get('/auth/me', auth, async (req, res, next) => {
  try {
    const result = await pool.query(`SELECT ${USER_FIELDS} FROM users WHERE id = $1 AND status = 'ACTIVE'`, [req.user.id]);
    if (!result.rowCount) throw httpError(401, 'Compte inactif ou introuvable.');
    return res.json(userDto(result.rows[0]));
  } catch (error) { return next(error); }
});

router.put('/auth/profile', auth, async (req, res, next) => {
  try {
    const { firstName, lastName, phone, avatarUrl } = req.body;
    if (!firstName?.trim() || !lastName?.trim()) throw httpError(400, 'Prénom et nom requis.');
    const result = await pool.query(
      `UPDATE users SET first_name = $1, last_name = $2, phone = $3, image_url = $4, updated_at = now()
       WHERE id = $5 RETURNING ${USER_FIELDS}`,
      [firstName.trim(), lastName.trim(), orNull(phone), orNull(avatarUrl), req.user.id]
    );
    return res.json(userDto(result.rows[0]));
  } catch (error) { return next(error); }
});

export default router;
