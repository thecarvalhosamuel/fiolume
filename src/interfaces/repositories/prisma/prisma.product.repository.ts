import { ProductUpsert } from "@/interfaces/models/product";
import { Product } from "@/interfaces/models/product";
import { ProductRepository } from "../interfaces/product.repository";
import prisma from "@/libs/prisma";

export class PrismaProductRepository implements ProductRepository {
 
	async create(product: ProductUpsert): Promise<Product> {
    
		const newProduct = await prisma.product.create({
			data: product,
		});
		return newProduct as Product;
	}
  
  findAll(): Promise<Product[]> {
    throw new Error("Method not implemented.");
  }
  findById(id: string): Promise<Product | null> {
    throw new Error("Method not implemented.");
  }
  findBySlug(slug: string): Promise<Product | null> {
    throw new Error("Method not implemented.");
  }
  delete(id: string): Promise<void> {
    throw new Error("Method not implemented.");
  }

}