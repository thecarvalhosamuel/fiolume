import type { ProductColor } from "@/interfaces/models/product";
import prisma from "@/libs/prisma";
import type { ProductColorRepository } from "../interfaces/productColor.repository";

export class PrismaProductColorRepository implements ProductColorRepository {
	async create(productColor: ProductColor): Promise<ProductColor> {
		const newColor = await prisma.productColor.create({
			data: {
				...productColor,
			},
		});
		return newColor;
	}

	async findAll(): Promise<ProductColor[]> {
		const productColors = await prisma.productColor.findMany();
		return productColors;
	}

	async findById(id: string): Promise<ProductColor | null> {
		const color = await prisma.productColor.findUnique({ where: { id } });
		return color;
	}

	async delete(id: string): Promise<void> {
		await prisma.productColor.delete({ where: { id } });
	}
}
