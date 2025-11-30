import type { FastifyReply, FastifyRequest } from "fastify";
import { categoryUpsertSchemaRequest } from "@/interfaces/models/product";
import { PrismaCategoryRepository } from "@/interfaces/repositories/prisma/prisma.category";
import { CategoryAddUseCase } from "@/usecases/category/category.add.usecase";

export async function categoryAddController(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	const categoryData = categoryUpsertSchemaRequest.parse(request.body);
	const prismaCategoryRepository = new PrismaCategoryRepository();
	const categoryAddUseCase = new CategoryAddUseCase(prismaCategoryRepository);

	const { category } = await categoryAddUseCase.execute(categoryData);
	return reply.status(201).send({ category });
}
