import type { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import { PrismaCategoryRepository } from "@/interfaces/repositories/prisma/prisma.category";
import { CategoryGetUseCase } from "@/usecases/category/category.get.usecase";

const paramsSchema = z.object({
	id: z.uuid().optional(),
	slug: z.string().optional(),
});

export async function categoryGetController(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	const { id, slug } = paramsSchema.parse(request.params);
	const prismaCategoryRepository = new PrismaCategoryRepository();
	const categoryGetUseCase = new CategoryGetUseCase(prismaCategoryRepository);

	const { category } = await categoryGetUseCase.execute({ id, slug });
	return reply.status(200).send({ category });
}
