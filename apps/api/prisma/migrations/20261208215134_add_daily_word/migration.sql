-- CreateTable
CREATE TABLE "DailyWord" (
    "id" SERIAL NOT NULL,
    "word" TEXT NOT NULL,
    "date" DATE NOT NULL,

    CONSTRAINT "DailyWord_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "DailyWord_date_key" ON "DailyWord"("date");
