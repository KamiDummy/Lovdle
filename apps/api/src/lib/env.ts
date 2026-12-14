import "dotenv/config";
export const env = {
  port: Number(process.env.PORT ?? 4000),
  isDevelopment: process.env.NODE_ENV === "development",
  webUrl: process.env.WEB_URL ?? "http://localhost:3000",
};
