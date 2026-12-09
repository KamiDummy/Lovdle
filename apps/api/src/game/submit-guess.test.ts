import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "../lib/prisma";
import { submitGuess } from "./submit-guess";

const userId = "player-1";
const now = new Date("2026-12-09T02:00:00Z");

describe("submitGuess", () => {
  beforeEach(async () => {
    await prisma.user.deleteMany();
    await prisma.dailyWord.deleteMany();

    await prisma.user.create({
      data: { id: userId, name: "Test", email: "player@example.com" },
    });
    await prisma.dailyWord.create({
      data: { date: new Date("2026-12-08"), word: "angel" },
    });
  });

  it("wins when the guess is the word", async () => {
    const outcome = await submitGuess(userId, "angel", now);

    expect(outcome).toMatchObject({ ok: true, status: "won" });
  });

  it("refuses a fake word without using up a guess", async () => {
    const outcome = await submitGuess(userId, "aaaaa", now);

    expect(outcome).toEqual({ ok: false, reason: "invalid_word" });
    expect(await prisma.guess.count()).toBe(0);
  });

  it("fails on the sixth wrong guess", async () => {
    for (let i = 0; i < 5; i++) {
      const outcome = await submitGuess(userId, "hello", now);
      expect(outcome).toMatchObject({ ok: true, status: "in_progress" });
    }

    const sixth = await submitGuess(userId, "hello", now);

    expect(sixth).toMatchObject({ ok: true, status: "failed" });
  });

  it("refuses more guesses after winning", async () => {
    await submitGuess(userId, "angel", now);

    const outcome = await submitGuess(userId, "hello", now);

    expect(outcome).toEqual({ ok: false, reason: "game_over" });
    expect(await prisma.guess.count()).toBe(1);
  });
});
