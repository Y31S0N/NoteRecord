-- DropIndex
DROP INDEX "Usuario_image_key";

-- AlterTable
ALTER TABLE "Usuario" ALTER COLUMN "image" DROP NOT NULL,
ALTER COLUMN "name" DROP NOT NULL;
