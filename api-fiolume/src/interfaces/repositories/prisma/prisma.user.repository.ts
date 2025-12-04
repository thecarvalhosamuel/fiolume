import type { User, UserCreate, UserUpdate } from "@/interfaces/models/user";
import type { UserRepository } from "@/interfaces/repositories/interfaces/users.repository";
import prisma from "@/libs/prisma";

export class PrismaUserRepository implements UserRepository {
	async create(createUserData: UserCreate): Promise<User> {
		const formattedData = {
			...createUserData,
			passwordHash: createUserData.password,
		}
		const { password, ...userDataWithoutPassword	 } = formattedData;
		
		const userCreated = await prisma.user.create({
			data: userDataWithoutPassword,
		});
		console.log(userCreated);
		return userCreated;
	}

	async update(userUpdate: UserUpdate): Promise<User> {
		const formattedData = {
			...userUpdate,
			passwordHash: userUpdate.password,
		}
		const { password, ...userDataWithoutPassword } = formattedData;
			const userUpdated = await prisma.user.update({
			where: { id: userUpdate.id },
			data: userDataWithoutPassword,
		});
		return userUpdated;
	}

	async findById(id: string): Promise<User | null> {
		const user = await prisma.user.findFirst({
			where: { id },
		});
		return user;
	}

	async findByEmail(email: string): Promise<User | null> {
		const user = await prisma.user.findUnique({
			where: { email },
		});
		return user;
	}

	async findAll(): Promise<User[]> {
		const users = await prisma.user.findMany();
		return users;
	}
	
	async countFindAll(): Promise<number> {
		const count = await prisma.user.count();
		return count;
	}
}
