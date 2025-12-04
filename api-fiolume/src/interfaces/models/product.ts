import z from "zod";

export interface ProductColor {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  name: string;
  slug: string;
  description: string | null;
  hex: string;
  isActive: boolean;
}

export interface ProductColorCreate {
  name: string;
  slug?: string;
  description?: string | null;
  hex: string;
  isActive?: boolean;
}

export const colorCreateSchemaRequest = z.object({
  name: z.string().min(2).max(100),
  slug: z.string().min(2).max(100).optional(),
  description: z.string().min(2).max(255).optional(),
  hex: z
    .string()
    .regex(/^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, {
      message: "Hex must be a valid hexadecimal color (ex: #FFF, #FFFFFF, FFF or FFFFFF).",
    }),
  isActive: z.boolean().default(true),
});

export interface Category {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  name: string;
  slug: string;
  description: string | null;
  isActive: boolean;

  products: Product[];
}

export interface CategoryUpsert {
  id?: string;
  name: string;
  slug?: string;
  description?: string;
  isActive?: boolean;
}

export const categoryUpsertSchemaRequest = z.object({
  name: z.string().min(2).max(100),
  slug: z.string().min(2).max(100).optional(),
  description: z.string().min(2).max(255).optional(),
  isActive: z.boolean().default(true),
});

export interface Product {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  name: string;
  description: string | null;
  color_id: string;
  price: number;
  stock: number;
  slug: string;
  categoryId: string;
  imageUrl: string;
  isActive: boolean;

  colors: ProductColor[];
  category: Category;
}

export interface ProductUpsert {
  id?: string;
  name: string;
  slug?: string;
  description?: string | null;
  price: number;
  stock?: number;
  categoryId: string;
  colorId: string;
  imageUrl?: string | null;
  isActive?: boolean;
}

export const productUpsertSchemaRequest = z.object({
  id: z.uuid().optional(),
  name: z.string().min(2).max(100),
  description: z.string().min(2).max(255).optional(),
  price: z.number().min(0),
  stock: z.number().default(0),
  slug: z.string().min(2).max(100).optional(),
  categoryId: z.uuid(),
  colorId: z.uuid(),
  imageUrl: z.url().optional(),
  isActive: z.boolean().default(true),
});