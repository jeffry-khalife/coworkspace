const format = (value, options) => new Date(value).toLocaleString('fr-FR', { timeZone: 'Europe/Paris', ...options });

export const formatDateTime = (value) => format(value, { dateStyle: 'full', timeStyle: 'short' });
export const formatTime = (value) => format(value, { timeStyle: 'short' });
