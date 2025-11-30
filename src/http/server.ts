import fastifyCors from "@fastify/cors";
import fastifyJwt from "@fastify/jwt";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import { fastify } from "fastify";
import {
	jsonSchemaTransform,
	serializerCompiler,
	validatorCompiler,
	type ZodTypeProvider,
} from "fastify-type-provider-zod";
import { env } from "@/config/env";
import { routes } from "@/routes";
import packgeJson from "../../package.json";
import { errorHandler } from "./errors";

const app = fastify().withTypeProvider<ZodTypeProvider>();
app.setSerializerCompiler(serializerCompiler);
app.setValidatorCompiler(validatorCompiler);

app.setErrorHandler(errorHandler);

app.register(fastifySwagger, {
	openapi: {
		info: {
			title: env.NAME,
			description: "API para o sistema de gestão de crochê FioLume",
			contact: {
				name: "Samuel",
				email: "carvalho.asamuel@gmail.com",
			},
			version: packgeJson.version,
		},
	},
	transform: jsonSchemaTransform,
});

app.register(fastifySwaggerUi, {
	routePrefix: "/docs",
});

app.register(fastifyCors);
app.register(fastifyJwt, {
	secret: env.JWT_SECRET,
});

app.register(routes);

app
	.listen({ port: env.SERVER_PORT })
	.then(() => console.log("HTTP Server Running"));
