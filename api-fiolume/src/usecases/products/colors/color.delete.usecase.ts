import type { ProductColorRepository } from "@/interfaces/repositories/interfaces/productColor.repository";

export interface ColorDeleteUseCaseResponse {
  success: boolean;
  message?: string;
}

export class ColorDeleteUseCase {
	constructor(
		private readonly productColorRepository: ProductColorRepository,
	) {}

	async execute(id: string): Promise<ColorDeleteUseCaseResponse> {
		const color = await this.productColorRepository.findById(id);
		if (!color) {
			return { success: false, message: "Color not found" };
		}
		await this.productColorRepository.delete(id);
    return { success: true };
	}
}
