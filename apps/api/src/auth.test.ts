import request from "supertest";
import { describe, expect, it, beforeEach } from "vitest";
import { app } from "./app";
import { prisma } from "./lib/prisma";

describe("auth", () => {
  beforeEach(async () => {
    await prisma.user.deleteMany();
  });

  it("recognize someone after sign up", async () => {
    const agent = request.agent(app);

    await agent.post("/api/auth/sign-up/email").send({
      name: "Test",
      email: "test@example.com",
      password: "password123",
    });

    const response = await agent.get("/api/me");
    expect(response.status).toBe(200);
    expect(response.body.user).toMatchObject({ name: "Test", email: "test@example.com" });
  });

  it("forgets someone after sign out", async () => {
    const agent = request.agent(app);

    await agent.post("/api/auth/sign-up/email").send({
      name: "Test",
      email: "test@example.com",
      password: "password123",
    });

    await agent.post("/api/auth/sign-out").set("Origin", "http://localhost:4000").send({});

    const response = await agent.get("/api/me");

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ message: "You need to log in" });
  });
  it("rejects someone who is not logged in", async () => {
    const response = await request(app).get("/api/me");

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ message: "You need to log in" });
  });
});
