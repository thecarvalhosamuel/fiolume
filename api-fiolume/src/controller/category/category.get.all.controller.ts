import type { FastifyReply, FastifyRequest } from "fastify";
import { PrismaCategoryRepository } from "@/interfaces/repositories/prisma/prisma.category";
import { CategoryGetAllUseCase } from "@/usecases/category/category.get.all.usecase";

export async function categoryGetAllController(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	const prismaCategoryRepository = new PrismaCategoryRepository();
	const categoryGetAllUseCase = new CategoryGetAllUseCase(
		prismaCategoryRepository,
	);
	const { categories } = await categoryGetAllUseCase.execute();
	return reply.status(200).send({ categories });
}
