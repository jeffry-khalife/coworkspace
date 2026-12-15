import { pool } from '../config/database.js';
import { formatDateTime, formatTime } from './dateUtils.js';

const period = (b) => `${b.space_name} le ${formatDateTime(b.start_at)} jusqu'à ${formatTime(b.end_at)}`;

const TEMPLATES = {
  BOOKING_CONFIRMATION: (b) => [`Réservation confirmée : ${b.space_name}`, `Votre réservation de ${period(b)} est confirmée.`],
  BOOKING_REMINDER: (b) => [`Rappel : ${b.space_name} dans moins de 24 h`, `Rappel : vous avez réservé ${period(b)}.`],
  BOOKING_CANCELLATION: (b) => [`Réservation annulée : ${b.space_name}`, `Votre réservation de ${period(b)} a été annulée.`]
};

export function sendDemoEmail(label, email, link) {
  console.log(`[Email démo: ${label}] ${email}${link ? ` — ${link}` : ''}`);
}

export async function notifyBooking(bookingId, type) {
  try {
    const result = await pool.query(
      `SELECT b.id, b.user_id, b.start_at, b.end_at, s.name AS space_name, u.email
       FROM bookings b JOIN spaces s ON s.id = b.space_id JOIN users u ON u.id = b.user_id
       WHERE b.id = $1`,
      [bookingId]
    );
    const booking = result.rows[0];
    const [subject, message] = TEMPLATES[type](booking);
    await pool.query(
      `INSERT INTO notifications (user_id, booking_id, type, subject, message, sent_at)
       VALUES ($1, $2, $3, $4, $5, now())`,
      [booking.user_id, booking.id, type, subject, message]
    );
    sendDemoEmail(subject, booking.email);
  } catch (error) {
    console.error(`Notification ${type} impossible pour la réservation ${bookingId}.`, error);
  }
}
