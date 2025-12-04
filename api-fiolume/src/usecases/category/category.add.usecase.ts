import type { Category, CategoryUpsert } from "@/interfaces/models/product";
import type { CategoryRepository } from "@/interfaces/repositories/interfaces/category.repository";
import { slugify } from "@/utils/functions/typeCases";

export interface CategoryAddUseCaseResponse {
  category: Category;
}

export class CategoryAddUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute({name, slug, description, isActive}: CategoryUpsert): Promise<CategoryAddUseCaseResponse> {
    if (!slug) {
			slug = slugify(name);
		}
    const categoryExists = await this.categoryRepository.findBySlug(slug ?? "");
		if (categoryExists) {
			throw new Error("Category with this slug already exists.");
		}
		
		const newCategory = await this.categoryRepository.create({ name, slug, description, isActive });
		return { category: newCategory };
	}
}