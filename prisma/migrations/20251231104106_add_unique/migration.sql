/*
  Warnings:

  - A unique constraint covering the columns `[userId,movieId]` on the table `WachlistItem` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "WachlistItem_userId_movieId_key" ON "WachlistItem"("userId", "movieId");
