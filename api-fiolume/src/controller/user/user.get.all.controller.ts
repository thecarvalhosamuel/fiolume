import type { FastifyReply, FastifyRequest } from "fastify";
import { PrismaUserRepository } from "@/interfaces/repositories/prisma/prisma.user.repository";
import { GetAllUsersUseCase } from "@/usecases/users/get.all.usecase";

export async function getAllUsersController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const prismaUserRepository = new PrismaUserRepository();
  const getAllUsersUseCase = new GetAllUsersUseCase(prismaUserRepository);
  const { users, count } = await getAllUsersUseCase.execute();

  return reply.send({ users, count });
}