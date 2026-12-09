import { describe, expect, it } from "vitest";
import { isValidWord } from "./is-valid-word";

describe("test isValidWord", () => {
  it("The word is in the list", () => {
    expect(isValidWord("hello")).toBe(true);
  });
  it("The word is NOT in the list", () => {
    expect(isValidWord("aaaaa")).toBe(false);
  });
  it("accepts capital letters", () => {
    expect(isValidWord("HELLO")).toBe(true);
  });
});
