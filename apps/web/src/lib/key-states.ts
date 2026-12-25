import type { LetterResult } from "@lovdle/shared";
import type { Guess } from "@/types";

const rank: Record<LetterResult, number> = { absent: 0, present: 1, correct: 2 };

export function getKeyStates(guesses: Guess[]): Record<string, LetterResult> {
  const notebook: Record<string, LetterResult> = {};

  for (const guess of guesses) {
    for (let i = 0; i < guess.word.length; i++) {
      const letter = guess.word[i];
      const result = guess.results[i];
      if (!letter || !result) continue;
      if (!notebook[letter] || rank[result] > rank[notebook[letter]]) {
        notebook[letter] = result;
      }
    }
  }

  return notebook;
}
