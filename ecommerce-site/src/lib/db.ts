import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

declare global {
  var prisma: PrismaClient | undefined;
}

let prisma: PrismaClient;

// Ensure there is always a valid connection string structure (even if local fallback)
const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/dropship_db';
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient({ adapter });
} else {
  if (!global.prisma) {
    global.prisma = new PrismaClient({ adapter });
  }
  prisma = global.prisma;
}

// Maintain connectDB helper signature so existing files do not crash when invoking it
export async function connectDB() {
  try {
    // In serverless, connection is established lazily, but calling connect forces validation
    await prisma.$connect();
    return prisma;
  } catch (error) {
    console.error("Prisma Database connection error:", error);
    return prisma;
  }
}

export { prisma };
export default connectDB;
