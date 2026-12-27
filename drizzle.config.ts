import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config({
    path:
        process.env.NODE_ENV === "production"
            ? ".env.production"
            : ".env.local",
});

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required for Drizzle commands.");
}

export default defineConfig({
  schema: "./database/schema",
  out: "./database/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
});
