import type { LetterResult } from "@lovdle/shared";

export function evaluateGuess(guess: string, word: string): LetterResult[] {
  if (guess.length !== 5 || word.length !== 5) {
    throw new Error("invalid length");
  }

  const result: LetterResult[] = Array(5).fill("absent");

  // loop to mark correct
  for (let i = 0; i < 5; i++) {
    if (guess[i] === word[i]) result[i] = "correct";
  }

  // loop to count remaining letters
  const remainingLetters: Record<string, number> = {};
  for (let i = 0; i < 5; i++) {
    if (result[i] !== "correct") {
      const letter = word[i];
      if (!letter) continue;
      if (remainingLetters[letter]) {
        remainingLetters[letter]++;
      } else {
        remainingLetters[letter] = 1;
      }
    }
  }

  // loop to fill present
  for (let i = 0; i < 5; i++) {
    if (result[i] === "correct") continue;
    const letter = guess[i];
    if (!letter) continue;

    if (remainingLetters[letter] && remainingLetters[letter] > 0) {
      result[i] = "present";
      remainingLetters[letter]--;
    }
  }
  return result;
}
