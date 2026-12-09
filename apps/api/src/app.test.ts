import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "./app";

describe("GET /health", () => {
  it("returns ok", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });
});
describe("404", () => {
  it("returns 404 for unknown page", async () => {
    const response = await request(app).get("/page-not-found");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ message: "Page Not Found" });
  });
});
