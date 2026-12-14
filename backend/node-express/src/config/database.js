import pg from 'pg';
import { env } from './environment.js';

export const pool = new pg.Pool({ connectionString: env.databaseUrl, options: '-c timezone=Europe/Paris' });

export async function withTransaction(callback) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}
