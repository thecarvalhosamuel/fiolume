import type { ProductColor, ProductColorCreate } from "@/interfaces/models/product";

export interface ProductColorRepository {
	create(productColor: ProductColorCreate): Promise<ProductColor>;
	findAll(): Promise<ProductColor[]>;
	findById(id: string): Promise<ProductColor | null>;
	findBySlug(slug: string): Promise<ProductColor | null>;
	delete(id: string): Promise<void>;
}
