import { httpError } from '../utils/apiResponse.js';

export function validateId(req, _res, next) {
  if (!/^\d+$/.test(req.params.id)) return next(httpError(400, 'Identifiant invalide.'));
  return next();
}
