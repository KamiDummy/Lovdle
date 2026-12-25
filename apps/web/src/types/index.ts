import type { GameStatus, LetterResult } from "@lovdle/shared";

export type Guess = { word: string; results: LetterResult[] };

export type GameResponse = {
  status: GameStatus;
  guesses: Guess[];
  answer: string | null;
  date: string;
};
