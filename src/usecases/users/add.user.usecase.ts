import { hash } from "bcryptjs";
import type { UserCreate } from "@/interfaces/models/user";
import type { UserRepository } from "@/interfaces/repositories/interfaces/users.repository";

export class AddUserUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute({ email, name, password }: UserCreate) {
		const userExists = await this.userRepository.findByEmail(email);
		if (userExists) {
			throw new Error("User with this email already exists.");
		}

		const passwordHash = await hash(password, 6);

		const newUser = await this.userRepository.create({
			email,
			name,
			password: passwordHash,
		});
		return newUser;
	}
}
