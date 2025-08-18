
import { PrismaClient } from "@prisma/client";
import { withPulse } from "@prisma/extension-pulse/node";


const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["query"], // opcional, útil en desarrollo
    
  }
).$extends(withPulse({apiKey: process.env.PRISMA_API_KEY_PULSE}));

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
