// lib/prisma.js
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

// Parse DATABASE_URL manualmente para asegurar que la contraseña sea un string
if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL no está definida en el entorno (.env)');
}

const dbUrl = new URL(process.env.DATABASE_URL);

const adapter = new PrismaPg({
  host: dbUrl.hostname,
  port: Number(dbUrl.port || 5432),
  user: dbUrl.username,
  password: dbUrl.password,
  database: dbUrl.pathname.replace(/^\//, '').split('?')[0],
});

export const prisma = new PrismaClient({
  adapter,
});