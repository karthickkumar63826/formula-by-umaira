import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function findUserByEmail(email) {
  const [user] = await db.select().from(users).where(eq(users.email, email));

  return user;
}
