import { describe, expect, it } from "vitest";
import { evaluateGuess } from "./evaluate-guess";

describe("evaluate users guess", () => {
  it("successful guess", () => {
    const guess = "guess";
    const word = "guess";

    const result = evaluateGuess(guess, word);

    expect(result).toEqual(["correct", "correct", "correct", "correct", "correct"]);
  });
  it("wrong guess ", () => {
    const guess = "aaaaa";
    const word = "bbbbb";

    const result = evaluateGuess(guess, word);

    expect(result).toEqual(["absent", "absent", "absent", "absent", "absent"]);
  });
  it("present guess ", () => {
    const guess = "abdce";
    const word = "edcba";

    const result = evaluateGuess(guess, word);

    expect(result).toEqual(["present", "present", "present", "present", "present"]);
  });
  it("repeated letters ", () => {
    const guess = "geese";
    const word = "heart";

    const result = evaluateGuess(guess, word);

    expect(result).toEqual(["absent", "correct", "absent", "absent", "absent"]);
  });

  it("wrong length", () => {
    const guess = "s";
    const word = "s";
    expect(() => {
      evaluateGuess(guess, word);
    }).toThrow();
  });
});
