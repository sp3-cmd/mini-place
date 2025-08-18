
import { PrismaClient } from "@prisma/client";
import { withPulse } from "@prisma/extension-pulse/node";


const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["query"], // opcional, útil en desarrollo
    
  }
).$extends(withPulse({apiKey: "postgres://84d8df78bda88df6611bd5a5c1122b5b9514b3848495c6b8e060cad9973c9b83:sk_4L0-LF9GzPVVIayAOmkQu@db.prisma.io:5432/?sslmode=require"}));

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
