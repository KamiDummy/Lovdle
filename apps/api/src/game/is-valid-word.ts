import answers from "./answers.json" with { type: "json" };
import guesses from "./guesses.json" with { type: "json" };

const wordList = new Set([...guesses, ...answers]);

export function isValidWord(guess: string): boolean {
  return wordList.has(guess.toLowerCase());
}
