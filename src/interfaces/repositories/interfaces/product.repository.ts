import { Product, ProductUpsert } from "@/interfaces/models/product";

export interface ProductRepository {
	create(product: ProductUpsert): Promise<Product>;
	findAll(): Promise<Product[]>;
	findById(id: string): Promise<Product | null>;
	findBySlug(slug: string): Promise<Product | null>;
	delete(id: string): Promise<void>;
}