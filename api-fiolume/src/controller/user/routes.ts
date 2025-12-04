import type { FastifyInstance } from "fastify";
import { addUserController } from "./user.add.controller";
import { getAllUsersController } from "./user.get.all.controller";
import { getUserController } from "./user.get.controller";

export async function userRoutes(app: FastifyInstance) {
	app.post("/", addUserController);
	app.get("/:id", getUserController);
	app.get("/", getAllUsersController);
}
