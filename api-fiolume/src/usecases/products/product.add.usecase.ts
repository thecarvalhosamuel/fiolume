import type { Product, ProductUpsert } from "@/interfaces/models/product";
import { ProductRepository } from "@/interfaces/repositories/interfaces/product.repository";
import type { ProductColorRepository } from "@/interfaces/repositories/interfaces/productColor.repository";
import { slugify } from "@/utils/functions/typeCases";
import { randomUUID } from "crypto";

export interface ProductAddUseCaseResponse {
	product: Product;
}

export class ProductAddUseCase {
	constructor(private readonly productRepository: ProductRepository) {}

	async execute({
		id,
		name,
		description,
		price,
		stock,
		slug,
		categoryId,
		colorId,
		imageUrl,
		isActive,
	}: ProductUpsert): Promise<ProductAddUseCaseResponse> {
		if (!slug) {
			slug = slugify(name);
		}
		const productExists = await this.productRepository.findBySlug(slug ?? "");
		if (productExists) {
			throw new Error("Product with this slug already exists.");
		}
    const product = await this.productRepository.create({ id: id ?? randomUUID(), name, description, price, stock, slug, categoryId, colorId, imageUrl: imageUrl ?? null, isActive: isActive ?? true });

    return { product: product as unknown as Product };
	}
}
