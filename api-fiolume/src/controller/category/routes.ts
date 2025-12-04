import type { FastifyInstance } from "fastify";
import { categoryAddController } from "./category.add.controller";
import { categoryGetAllController } from "./category.get.all.controller";
import { categoryGetController } from "./category.get.controller";

export async function categoryRoutes(app: FastifyInstance) {
  app.post("/", categoryAddController);
  app.get("/", categoryGetAllController);
  app.get("/:id", categoryGetController);
}