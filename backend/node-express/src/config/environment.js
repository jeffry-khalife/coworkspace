import 'dotenv/config';

for (const name of ['DATABASE_URL', 'JWT_SECRET']) {
  if (!process.env[name]) throw new Error(`${name} est requis dans backend/node-express/.env`);
}

export const env = {
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  port: Number(process.env.PORT) || 3001,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  isProduction: process.env.NODE_ENV === 'production'
};
