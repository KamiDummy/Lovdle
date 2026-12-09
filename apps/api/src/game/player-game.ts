import { prisma } from "../lib/prisma";
import { getDailyWord } from "./daily-word";

export async function getPlayerGame(userId: string, now: Date) {
  const word = await getDailyWord(now);
  const game = await prisma.game.upsert({
    where: { userId_dailyWordId: { userId: userId, dailyWordId: word.id } },
    update: {},
    create: {
      userId: userId,
      dailyWordId: word.id,
      status: "in_progress",
    },
    include: { guesses: { orderBy: { guessNumber: "asc" } } },
  });
  return game;
}
