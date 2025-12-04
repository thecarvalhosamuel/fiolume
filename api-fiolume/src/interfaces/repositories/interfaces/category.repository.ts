import type { Category, CategoryUpsert } from "@/interfaces/models/product";

export interface CategoryRepository {
  create(category: CategoryUpsert): Promise<Category>;
  findAll(): Promise<Category[]>;
  findById(id: string): Promise<Category | null>;
  findBySlug(slug: string): Promise<Category | null>;
  update(category: CategoryUpsert): Promise<Category>;
  delete(id: string): Promise<void>;
}