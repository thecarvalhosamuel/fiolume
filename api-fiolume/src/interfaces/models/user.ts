import z from "zod";

interface User {
	id: string;
	createdAt: Date;
	updatedAt: Date;
	email: string;
	name: string;
	passwordHash: string;
}

interface UserCreate {
	email: string;
	name: string;
	password: string;
}

interface UserUpdate {
	id: string;
	name?: string;
	password?: string;
}

const userCreateSchemaRequest = z.object({
	email: z.email(),
	name: z.string().min(2).max(100),
	password: z.string().min(6).max(100),
});

export type { User, UserCreate, UserUpdate };
export { userCreateSchemaRequest };
