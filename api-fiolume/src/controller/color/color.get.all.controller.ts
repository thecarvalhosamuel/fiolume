import type { FastifyReply, FastifyRequest } from "fastify";
import { PrismaProductColorRepository } from "@/interfaces/repositories/prisma/prisma.productColor.repository";
import { ColorGetAllUseCase } from "@/usecases/products/colors/color.get.all.usecase";

export async function colorGetAllController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const prismaProductColorRepository = new PrismaProductColorRepository();
  const colorGetAllUseCase = new ColorGetAllUseCase(prismaProductColorRepository);
  const { colors } = await colorGetAllUseCase.execute();
  return reply.status(200).send({ colors });
}