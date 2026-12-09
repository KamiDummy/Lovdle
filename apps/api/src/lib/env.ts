import "dotenv/config";
export const env = {
  port: Number(process.env.PORT ?? 4000),
  isDevelopment: process.env.NODE_ENV === "development",
};
