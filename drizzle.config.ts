import { defineConfig } from "drizzle-kit";
import { config } from "dotenv";

config({ path: ".env" });

const dbCredentials: any = {
  host: process.env.DB_HOST!,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER!,
  database: process.env.DB_NAME!,
};

if (process.env.DB_PASSWORD) {
  dbCredentials.password = process.env.DB_PASSWORD;
}

export default defineConfig({
  out: "./drizzle",
  schema: "./db/schema.ts",
  dialect: "mysql",
  dbCredentials,
});
