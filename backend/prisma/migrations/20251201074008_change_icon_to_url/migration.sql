/*
  Warnings:

  - You are about to drop the column `iconBase64` on the `Profile` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `Profile` DROP COLUMN `iconBase64`,
    ADD COLUMN `iconUrl` TEXT NULL;
