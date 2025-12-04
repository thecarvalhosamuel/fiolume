import type { Category } from "@/interfaces/models/product";
import type { CategoryRepository } from "@/interfaces/repositories/interfaces/category.repository";

export interface CategoryGetUseCaseRequest {
  id?: string;
  slug?: string;
}

export interface CategoryGetUseCaseResponse {
	category: Category;
}

export class CategoryGetUseCase {
	constructor(private readonly categoryRepository: CategoryRepository) {}

	async execute({id, slug}: CategoryGetUseCaseRequest): Promise<CategoryGetUseCaseResponse> {
    if(!id && !slug){
      throw new Error("Either id or slug is required.");
    }
		const category = id 
    ? await this.categoryRepository.findById(id) 
    : await this.categoryRepository.findBySlug(slug ?? "") ?? null;

		if (!category) throw new Error("Category not found.");
    
		return { category: category as Category };
	}
}
