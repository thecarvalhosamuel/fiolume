import type { ProductColor, ProductColorCreate } from "@/interfaces/models/product";
import type { ProductColorRepository } from "@/interfaces/repositories/interfaces/productColor.repository";
import { slugify } from "@/utils/functions/typeCases";

export interface ColorAddUseCaseResponse {
  color: ProductColor;
}

export class ColorAddUseCase {
	constructor(
		private readonly productColorRepository: ProductColorRepository,
	) {}

	async execute({ name, slug, description, hex, isActive }: ProductColorCreate): Promise<ColorAddUseCaseResponse> {
    if(!slug){
      slug = slugify(name);
    }
		const color = await this.productColorRepository.create({
			name,
			slug,
			description: description ?? null,
			hex,
			isActive: isActive ?? true,
		});
		return { color: color };
	}
}
