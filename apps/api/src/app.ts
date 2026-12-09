import express, { type ErrorRequestHandler } from "express";
import { env } from "./lib/env";
export const app = express();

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
