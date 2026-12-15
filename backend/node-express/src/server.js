import app from './app.js';
import { env } from './config/environment.js';
import { pool } from './config/database.js';
import { startReminderJob } from './jobs/bookingReminder.js';

const server = app.listen(env.port, () => console.log(`API CoWork'Space démarrée sur http://localhost:${env.port}`));
const reminders = startReminderJob();

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    clearInterval(reminders);
    server.close(() => pool.end().then(() => process.exit(0)));
  });
}
