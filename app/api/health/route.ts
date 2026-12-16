import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ ok: true, database: 'connected' });
  } catch {
    return NextResponse.json({ ok: false, database: 'not_connected', hint: 'Set DATABASE_URL in the deployment environment.' }, { status: 503 });
  }
}
