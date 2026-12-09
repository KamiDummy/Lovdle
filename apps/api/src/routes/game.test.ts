import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { app } from "../app";
import { getToday } from "../game/get-today";
import { prisma } from "../lib/prisma";

async function signedUpAgent() {
  const agent = request.agent(app);
  await agent.post("/api/auth/sign-up/email").send({
    name: "Test",
    email: "test@example.com",
    password: "password123",
  });
  return agent;
}

describe("game routes", () => {
  beforeEach(async () => {
    await prisma.user.deleteMany();
    await prisma.dailyWord.deleteMany();
    await prisma.dailyWord.create({
      data: { date: new Date(getToday(new Date())), word: "angel" },
    });
  });

  it("requires a login", async () => {
    const load = await request(app).get("/api/game");
    const guess = await request(app).post("/api/game/guess").send({ guess: "angel" });

    expect(load.status).toBe(401);
    expect(guess.status).toBe(401);
  });

  it("starts with an empty board and hides the answer", async () => {
    const agent = await signedUpAgent();

    const response = await agent.get("/api/game");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "in_progress", guesses: [], answer: null });
  });

  it("keeps a guess and its colors on the board", async () => {
    const agent = await signedUpAgent();

    const guess = await agent.post("/api/game/guess").send({ guess: "hello" });
    const board = await agent.get("/api/game");

    expect(guess.status).toBe(200);
    expect(board.body.guesses).toEqual([{ word: "hello", results: guess.body.results }]);
    expect(board.body.answer).toBeNull();
  });

  it("reveals the answer once the game is over", async () => {
    const agent = await signedUpAgent();

    await agent.post("/api/game/guess").send({ guess: "angel" });
    const board = await agent.get("/api/game");

    expect(board.body).toMatchObject({ status: "won", answer: "angel" });
  });

  it("refuses a guess that is not 5 letters or not a word", async () => {
    const agent = await signedUpAgent();

    const tooShort = await agent.post("/api/game/guess").send({ guess: "cat" });
    const fake = await agent.post("/api/game/guess").send({ guess: "aaaaa" });

    expect(tooShort.status).toBe(422);
    expect(fake.status).toBe(422);
    expect(fake.body).toEqual({ message: "invalid_word" });
  });
});
