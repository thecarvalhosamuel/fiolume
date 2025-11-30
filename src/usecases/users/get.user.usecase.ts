import type { User } from "@/interfaces/models/user";
import type { UserRepository } from "@/interfaces/repositories/interfaces/users.repository";

interface GetUserUseCaseResponse {
	user: User | null;
}

export class GetUserUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(id: string): Promise<GetUserUseCaseResponse> {
		const user = await this.userRepository.findById(id);
		if(!user) return { user: null };
		const { passwordHash, ...userWithoutPassword } = user;
		return { user: userWithoutPassword as User };
	}
}
