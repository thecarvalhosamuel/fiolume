import type { Category, CategoryUpsert } from "@/interfaces/models/product";
import prisma from "@/libs/prisma";
import type { CategoryRepository } from "../interfaces/category.repository";

export class PrismaCategoryRepository implements CategoryRepository {
	async create(category: CategoryUpsert): Promise<Category> {
		const newCategory = await prisma.category.create({
			data: {...category, slug: category.slug ?? ""},
		});
		return newCategory as Category;
	}

  async findAll(): Promise<Category[]> {
    const categories = await prisma.category.findMany();
    return categories as Category[];
  }
  async findById(id: string): Promise<Category | null> {
    const category = await prisma.category.findUnique({ where: { id } });
    return category as Category | null;
  }

  async findBySlug(slug: string): Promise<Category | null> {
    const category = await prisma.category.findUnique({ 
      where: { slug } 
    });
    return category as Category | null;
  }

  async update(category: CategoryUpsert): Promise<Category> {
    const categoryUpdated = await prisma.category.update({
      where: { id: category.id },
      data: category
    })
    return categoryUpdated as Category;
  }

  async delete(id: string): Promise<void> {
    await prisma.category.delete({ where: { id } });
  }
}
