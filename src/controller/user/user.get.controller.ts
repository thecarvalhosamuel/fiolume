import type { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import { PrismaUserRepository } from "@/interfaces/repositories/prisma/prisma.user.repository";
import { GetUserUseCase } from "@/usecases/users/get.user.usecase";

export async function getUserController(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	const paramsSchema = z.object({ id: z.cuid() });
	const { id } = paramsSchema.parse(request.params);

	const prismaUserRepository = new PrismaUserRepository();
	const getUserUseCase = new GetUserUseCase(prismaUserRepository);
	const { user } = await getUserUseCase.execute(id);

	return reply.status(200).send(user);
}
