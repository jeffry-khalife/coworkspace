const CONSTRAINT_ERRORS = {
  users_email_key: [409, 'Cette adresse email est déjà utilisée.'],
  spaces_name_key: [409, 'Un espace porte déjà ce nom.'],
  chk_spaces_desk_capacity: [400, 'Un poste de travail a une capacité de 1.'],
  chk_series_time: [400, 'Une réservation répétée doit commencer et finir le même jour.'],
  no_overlapping_bookings: [409, 'Cet espace est déjà réservé sur un de ces créneaux.']
};

const CODE_ERRORS = {
  '22001': [400, 'Un des champs est trop long.'],
  '22P02': [400, 'Paramètre invalide.'],
  '22007': [400, 'Date invalide.'],
  '22008': [400, 'Date invalide.']
};

export function errorHandler(error, _req, res, _next) {
  if (error.status) return res.status(error.status).json({ error: error.message });
  const known = CONSTRAINT_ERRORS[error.constraint] || CODE_ERRORS[error.code];
  if (known) return res.status(known[0]).json({ error: known[1] });
  console.error(error);
  return res.status(500).json({ error: 'Erreur interne du serveur.' });
}
