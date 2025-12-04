/*
  Warnings:

  - You are about to drop the `_ProductColorProduct` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `color_id` to the `products` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "_ProductColorProduct" DROP CONSTRAINT "_ProductColorProduct_A_fkey";

-- DropForeignKey
ALTER TABLE "_ProductColorProduct" DROP CONSTRAINT "_ProductColorProduct_B_fkey";

-- AlterTable
ALTER TABLE "products" ADD COLUMN     "color_id" TEXT NOT NULL;

-- DropTable
DROP TABLE "_ProductColorProduct";

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_color_id_fkey" FOREIGN KEY ("color_id") REFERENCES "product_colors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
