import { beforeEach, describe, expect, it } from "vitest";
import { getDailyWord } from "./daily-word";
import { prisma } from "../lib/prisma";

describe("test daily word ", () => {
  beforeEach(async () => {
    await prisma.dailyWord.deleteMany();
  });
  it("2 calls give same date", async () => {
    const word1 = await getDailyWord(new Date());
    const word2 = await getDailyWord(new Date());

    expect(word1.id).toBe(word2.id);
  });
});
