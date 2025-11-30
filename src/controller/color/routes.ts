import type { FastifyInstance } from "fastify";
import { colorAddController } from "./color.add.controller";
import { colorDeleteController } from "./color.delete.controller";
import { colorGetAllController } from "./color.get.all.controller";

export async function colorRoutes(app: FastifyInstance) {
  app.post("/", colorAddController);
  app.get("/", colorGetAllController);
  app.delete("/:id", colorDeleteController);
}