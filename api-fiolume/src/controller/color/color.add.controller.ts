import type { FastifyReply, FastifyRequest } from "fastify";
import { colorCreateSchemaRequest } from "@/interfaces/models/product";
import { PrismaProductColorRepository } from "@/interfaces/repositories/prisma/prisma.productColor.repository";
import { ColorAddUseCase } from "@/usecases/products/colors/color.add.usecase";

export async function colorAddController(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	const colorData = colorCreateSchemaRequest.parse(request.body);

  const prismaProductColorRepository = new PrismaProductColorRepository();
	const colorAddUseCase = new ColorAddUseCase(prismaProductColorRepository);
	const { color }  = await colorAddUseCase.execute(colorData);
	return reply.status(201).send({ color });
}
