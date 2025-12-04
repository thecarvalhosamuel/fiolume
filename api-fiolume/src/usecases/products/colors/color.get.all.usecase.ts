import type { ProductColor } from "@/interfaces/models/product";
import type { ProductColorRepository } from "@/interfaces/repositories/interfaces/productColor.repository";

export interface ColorGetAllUseCaseResponse {
	colors: ProductColor[];
}

export class ColorGetAllUseCase {
	constructor(
		private readonly productColorRepository: ProductColorRepository,
	) {}

	async execute(): Promise<ColorGetAllUseCaseResponse> {
		const colors = await this.productColorRepository.findAll();
		return { colors };
	}
}
