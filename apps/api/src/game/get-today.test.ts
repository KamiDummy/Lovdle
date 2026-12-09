import { beforeEach, describe, expect, it } from "vitest";
import { getToday } from "./get-today";
import { prisma } from "../lib/prisma";

describe("test date", () => {
  beforeEach(async () => {
    await prisma.dailyWord.deleteMany();
  });
  it("date formatted properly", () => {
    const date = getToday(new Date("2026-12-09T02:00:00Z"));

    expect(date).toBe("2026-12-08");
  });
});
