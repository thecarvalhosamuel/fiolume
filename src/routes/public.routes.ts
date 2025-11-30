import type { FastifyInstance } from "fastify";
import { healthcheckRoutes } from "@/controller/_/healthcheck/route";

export async function publicRoutes(app: FastifyInstance) {
	app.register(healthcheckRoutes, { prefix: "/healthcheck" });
}
