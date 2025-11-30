import type { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import { PrismaProductColorRepository } from "@/interfaces/repositories/prisma/prisma.productColor.repository";
import { ColorDeleteUseCase } from "@/usecases/products/colors/color.delete.usecase";

export async function colorDeleteController(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	const paramsSchema = z.object({ id: z.uuid() });
	const { id } = paramsSchema.parse(request.params);
	const prismaProductColorRepository = new PrismaProductColorRepository();
	const colorDeleteUseCase = new ColorDeleteUseCase(
		prismaProductColorRepository,
	);
	const { success, message } = await colorDeleteUseCase.execute(id);
	if (!success) {
		return reply.status(400).send({ message });
	}
	return reply.status(200).send({ success });
}
