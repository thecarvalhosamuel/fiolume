import type { FastifyInstance } from "fastify";
import { userRoutes } from "@/controller/user/routes";
import { publicRoutes } from "./public.routes";

export async function routes(app: FastifyInstance) {
	app.register(publicRoutes, { prefix: "/public" });
	app.register(userRoutes, { prefix: "/users" });
}
