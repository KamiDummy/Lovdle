import "dotenv/config";
import { defineConfig } from "vitest/config";

const testDatabaseUrl = process.env.TEST_DATABASE_URL;

if (!testDatabaseUrl) {
  throw new Error("TEST_DATABASE_URL is not set");
}

export default defineConfig({
  test: {
    env: { DATABASE_URL: testDatabaseUrl },
    fileParallelism: false,
  },
});
