/*
  Warnings:

  - Added the required column `evidenceUrl` to the `Expense` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Expense" ADD COLUMN     "evidenceUrl" TEXT NOT NULL;
