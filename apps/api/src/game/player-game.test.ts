import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "../lib/prisma";
import { getPlayerGame } from "./player-game";

describe("test game", () => {
  beforeEach(async () => {
    await prisma.game.deleteMany();
    await prisma.user.deleteMany();
  });

  it("starts a new game with no guesses", async () => {
    const user = await prisma.user.create({
      data: { id: "player-1", name: "Test", email: "player@example.com" },
    });
    const game = await getPlayerGame(user.id, new Date("2026-12-09T02:00:00Z"));

    expect(game.status).toBe("in_progress");
    expect(game.guesses).toEqual([]);
  });

  it("returns the same game the second time", async () => {
    const user = await prisma.user.create({
      data: { id: "player-1", name: "Test", email: "player@example.com" },
    });
    const game1 = await getPlayerGame(user.id, new Date("2026-12-09T02:00:00Z"));
    const game2 = await getPlayerGame(user.id, new Date("2026-12-09T02:00:01Z"));

    expect(game1.id).toBe(game2.id);
  });
});
