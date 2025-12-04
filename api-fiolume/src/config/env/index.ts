import { resolve } from "node:path";
import { config } from "dotenv";
import z from "zod";

// Carrega o arquivo .env correto baseado no NODE_ENV
const nodeEnv = process.env.NODE_ENV || "development";
const envFile =
	nodeEnv === "development" ? ".env.development" : `.env.${nodeEnv}`;

// Tenta carregar o arquivo específico do ambiente, se não existir, carrega o .env padrão
config({ path: resolve(process.cwd(), envFile) });
// Carrega também o .env como fallback para variáveis não definidas no arquivo específico
config({ path: resolve(process.cwd(), ".env"), override: false });

const envSchema = z.object({
	NODE_ENV: z
		.enum(["development", "production", "test"])
		.default("development"),
	NAME: z.string(),
	PORT: z.coerce.number().default(3333),
	HOST: z.string().default("localhost"),
	DATABASE_URL: z.string(),
	JWT_SECRET: z.string().min(1),
});

const _env = envSchema.parse(process.env);

export const env = {
	NODE_ENV: _env.NODE_ENV,
	NAME: _env.NAME,
	SERVER_PORT: _env.PORT,
	DATABASE_URL: _env.DATABASE_URL,
	JWT_SECRET: _env.JWT_SECRET,
};
