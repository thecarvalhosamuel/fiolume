import type { Category } from "@/interfaces/models/product";
import type { CategoryRepository } from "@/interfaces/repositories/interfaces/category.repository";

export interface CategoryGetAllUseCaseResponse {
	categories: Category[];
}

export class CategoryGetAllUseCase {
	constructor(private readonly categoryRepository: CategoryRepository) {}

	async execute(): Promise<CategoryGetAllUseCaseResponse> {
		const categories = await this.categoryRepository.findAll();
		return { categories: categories as Category[] };
	}
}
