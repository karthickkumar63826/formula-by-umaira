import { config } from "dotenv";
config({ path: ".env" });

import bcrypt from "bcrypt";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { users } from "../db/schema";

async function main() {
  const connection = await mysql.createConnection({
    host:     process.env.DB_HOST,
    port:     Number(process.env.DB_PORT),
    user:     process.env.DB_USER,
    password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME,
  });

  const db = drizzle(connection);
  const password = await bcrypt.hash(process.env.ADMIN_PASSWORD!, 10);

  await db.insert(users).values({
    name:     "Admin",
    email:    process.env.ADMIN_EMAIL!,
    phone:    "1234567890",
    password,
    role:     "ADMIN",
  }).onDuplicateKeyUpdate({
    set: { password, role: "ADMIN" },
  });

  console.log("✅ Admin user seeded:", process.env.ADMIN_EMAIL);
  await connection.end();
}

main().catch((err) => {
  console.error("❌ Seed error:", err);
  process.exit(1);
});
