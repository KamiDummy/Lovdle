import type { LetterResult } from "@lovdle/shared";
import type { GameStatus } from "../generated/prisma/client";
import { isValidWord } from "./is-valid-word";
import { getPlayerGame } from "./player-game";
import { prisma } from "../lib/prisma";
import { getDailyWord } from "./daily-word";
import { evaluateGuess } from "./evaluate-guess";

type GuessOutcome =
  | { ok: false; reason: "invalid_word" | "game_over" }
  | { ok: true; results: LetterResult[]; status: GameStatus };

export async function submitGuess(userId: string, guess: string, now: Date): Promise<GuessOutcome> {
  if (!isValidWord(guess)) {
    return { ok: false, reason: "invalid_word" };
  }
  const game = await getPlayerGame(userId, now);
  if (game.status !== "in_progress") {
    return { ok: false, reason: "game_over" };
  }

  await prisma.guess.create({
    data: {
      gameId: game.id,
      guessNumber: game.guesses.length + 1,
      guessWord: guess.toLowerCase(),
    },
  });
  const dailyWord = await getDailyWord(now);
  const results = evaluateGuess(guess.toLowerCase(), dailyWord.word);

  let status: GameStatus = "in_progress";

  if (
    results.every((n) => {
      return n === "correct";
    })
  ) {
    status = "won";
  } else if (game.guesses.length === 5) {
    status = "failed";
  }
  await prisma.game.update({
    where: { id: game.id },
    data: { status: status },
  });
  return { ok: true, results, status };
}
