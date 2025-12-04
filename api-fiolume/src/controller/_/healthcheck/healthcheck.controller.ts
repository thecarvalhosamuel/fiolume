import type { FastifyReply, FastifyRequest } from "fastify";
import { env } from "@/config/env";
import packgeJson from "../../../../package.json";

export async function healthcheckController(
	_: FastifyRequest,
	reply: FastifyReply,
) {
	const date = new Date();
	const format = new Intl.DateTimeFormat("pt-BR", {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		timeZone: "America/Sao_Paulo",
	});
	return reply.status(200).send({
		name: env.NAME,
		version: packgeJson.version,
		timestamp: format.format(date),
		status: "Running",
	});
}
