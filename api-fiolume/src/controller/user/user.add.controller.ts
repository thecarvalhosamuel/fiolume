import type { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import { userCreateSchemaRequest } from "@/interfaces/models/user";
import { PrismaUserRepository } from "@/interfaces/repositories/prisma/prisma.user.repository";
import { AddUserUseCase } from "@/usecases/users/add.user.usecase";

export async function addUserController(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	const userData = userCreateSchemaRequest.parse(request.body);

	const prismaUserRepository = new PrismaUserRepository();
	const addUserUseCase = new AddUserUseCase(prismaUserRepository);
	const user = await addUserUseCase.execute(userData);

	return reply.status(201).send({user});
}
