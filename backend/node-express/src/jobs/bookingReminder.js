import { pool } from '../config/database.js';
import { notifyBooking } from '../utils/notifications.js';

export async function sendReminders() {
  try {
    const due = await pool.query(
      `SELECT b.id FROM bookings b
       WHERE b.status = 'CONFIRMED' AND b.start_at > now() AND b.start_at <= now() + INTERVAL '24 hours'
         AND NOT EXISTS (SELECT 1 FROM notifications n WHERE n.booking_id = b.id AND n.type = 'BOOKING_REMINDER')`
    );
    for (const { id } of due.rows) await notifyBooking(id, 'BOOKING_REMINDER');
  } catch (error) {
    console.error('Erreur lors de la vérification des rappels.', error);
  }
}

export function startReminderJob() {
  sendReminders();
  return setInterval(sendReminders, 15 * 60 * 1000).unref();
}
