/*
  Warnings:

  - You are about to alter the column `timestamp_seconds` on the `Apunte` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `DoublePrecision`.

*/
-- AlterTable
ALTER TABLE "Apunte" ALTER COLUMN "timestamp_seconds" SET DATA TYPE DOUBLE PRECISION;
