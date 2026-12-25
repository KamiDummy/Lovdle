import { prisma } from "../lib/prisma";
import answers from "./answers.json" with { type: "json" };
import { getToday } from "./get-today";

export async function getDailyWord(now: Date) {
  const word = answers[Math.floor(Math.random() * answers.length)];

  if (!word) {
    throw new Error("The word list is empty");
  }
  const date = new Date(getToday(now));
  const dailyWord = await prisma.dailyWord.upsert({
    where: { date: date },
    update: {},
    create: {
      date: date,
      word: word,
    },
  });
  return dailyWord;
}
