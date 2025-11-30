import type { User, UserCreate, UserUpdate } from "../../models/user";

export interface UserRepository {
	create(createUserData: UserCreate): Promise<User>;
	update(userUpdate: UserUpdate): Promise<User>;
	findById(id: string): Promise<User | null>;
	findByEmail(email: string): Promise<User | null>;
	findAll(): Promise<User[]>;
	countFindAll(): Promise<number>;
}
