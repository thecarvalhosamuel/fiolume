import type { FastifyInstance } from "fastify";
import { healthcheckController } from "./healthcheck.controller";

export async function healthcheckRoutes(app: FastifyInstance) {
	app.get("/", healthcheckController);
}
