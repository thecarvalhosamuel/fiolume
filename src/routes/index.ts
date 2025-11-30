import type { FastifyInstance } from "fastify";
import { categoryRoutes } from "@/controller/category/routes";
import { colorRoutes } from "@/controller/color/routes";
import { userRoutes } from "@/controller/user/routes";
import { publicRoutes } from "./public.routes";

export async function routes(app: FastifyInstance) {
	app.register(publicRoutes, { prefix: "/public" });
	app.register(userRoutes, { prefix: "/users" });
	app.register(colorRoutes, { prefix: "/colors" });
	app.register(categoryRoutes, { prefix: "/categories" });
}
