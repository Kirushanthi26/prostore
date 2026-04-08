import { PrismaClient } from "@/lib/generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const generatePrismaClient = () => {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter });
};

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof generatePrismaClient> | undefined;
};

export const prisma = globalForPrisma.prisma ?? generatePrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
