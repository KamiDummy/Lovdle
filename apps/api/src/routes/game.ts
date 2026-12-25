import { Router } from "express";
import { z } from "zod";
import { submitGuess } from "../game/submit-guess";
import { requireAuth } from "../middleware/require-auth";
import { getPlayerGame } from "../game/player-game";
import { evaluateGuess } from "../game/evaluate-guess";
import { getDailyWord } from "../game/daily-word";
import { getToday } from "../game/get-today";

export const gameRouter = Router();

const guessBody = z.object({ guess: z.string().length(5), date: z.string() });

gameRouter.post("/guess", requireAuth, async (req, res) => {
  const body = guessBody.safeParse(req.body);

  if (!body.success) {
    res.status(422).json({ message: "A guess must be 5 letters" });
    return;
  }
  const now = new Date();

  if (body.data.date !== getToday(now)) {
    res.status(409).json({ message: "day_changed" });
    return;
  }
  const outcome = await submitGuess(res.locals.session.user.id, body.data.guess, now);

  if (!outcome.ok) {
    res.status(422).json({ message: outcome.reason });
    return;
  }

  res.json(outcome);
});

gameRouter.get("/", requireAuth, async (req, res) => {
  const now = new Date();
  const game = await getPlayerGame(res.locals.session.user.id, now);
  const { word } = await getDailyWord(now);

  res.json({
    status: game.status,
    guesses: game.guesses.map((guess) => ({
      word: guess.guessWord,
      results: evaluateGuess(guess.guessWord, word),
    })),
    answer: game.status === "in_progress" ? null : word,
    date: getToday(now),
  });
});
