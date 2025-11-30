import type { User } from "@/interfaces/models/user";
import type { UserRepository } from "@/interfaces/repositories/interfaces/users.repository";

interface GetAllUsersUseCaseResponse {
	users: User[];
	count: number;
}

export class GetAllUsersUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(): Promise<GetAllUsersUseCaseResponse> {
		const usersDb = await this.userRepository.findAll();
		const count = await this.userRepository.countFindAll();

		const users = usersDb.map((user) => {
			return {
				id: user.id,
				createdAt: user.createdAt,
				updatedAt: user.updatedAt,
				email: user.email,
				name: user.name,
			};
		});
		return { users: users as User[], count };
	}
}
