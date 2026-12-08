-- CreateEnum
CREATE TYPE "GameStatus" AS ENUM ('failed', 'in_progress', 'won');

-- CreateTable
CREATE TABLE "Game" (
    "id" SERIAL NOT NULL,
    "status" "GameStatus" NOT NULL DEFAULT 'in_progress',
    "dailyWordId" INTEGER NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Game_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Guess" (
    "id" SERIAL NOT NULL,
    "gameId" INTEGER NOT NULL,
    "guessNumber" INTEGER NOT NULL,
    "guessWord" TEXT NOT NULL,

    CONSTRAINT "Guess_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Game_userId_dailyWordId_key" ON "Game"("userId", "dailyWordId");

-- CreateIndex
CREATE UNIQUE INDEX "Guess_gameId_guessNumber_key" ON "Guess"("gameId", "guessNumber");

-- AddForeignKey
ALTER TABLE "Game" ADD CONSTRAINT "Game_dailyWordId_fkey" FOREIGN KEY ("dailyWordId") REFERENCES "DailyWord"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Game" ADD CONSTRAINT "Game_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Guess" ADD CONSTRAINT "Guess_gameId_fkey" FOREIGN KEY ("gameId") REFERENCES "Game"("id") ON DELETE CASCADE ON UPDATE CASCADE;
