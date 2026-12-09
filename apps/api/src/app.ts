import express, { type ErrorRequestHandler } from "express";
import { env } from "./lib/env";

import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth";
import { requireAuth } from "./middleware/require-auth";

export const app = express();

app.all("/api/auth/*splat", toNodeHandler(auth));

app.get("/api/me", requireAuth, (req, res) => {
  res.json({ user: res.locals.session.user });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
app.use((req, res) => {
  res.status(404).json({ message: "Page Not Found" });
});

const handleError: ErrorRequestHandler = (err, req, res, _next) => {
  console.error(err);
  res.status(500).json({
    message: env.isDevelopment && err instanceof Error ? err.message : "Something went wrong",
  });
};
app.use(handleError);
