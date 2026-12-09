import compliments from "./compliments.json" with { type: "json" };
import guesses from "./guesses.json" with { type: "json" };

const wordList = new Set([...guesses, ...compliments]);

export function isValidWord(guess: string): boolean {
  return wordList.has(guess.toLowerCase());
}
