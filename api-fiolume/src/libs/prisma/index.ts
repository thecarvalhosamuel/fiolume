import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { env } from "@/config/env";
import { PrismaClient } from "./generated/client";

// Prisma Client with PostgreSQL adapter
const connectionString = env.DATABASE_URL;

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
	adapter,
	log: ["query"],
});

export default prisma;
