import { db } from "@/db";
import { webinars } from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";

export async function createWebinar(data) {
  const id = crypto.randomUUID();

  await db.insert(webinars).values({
    id,
    ...data,
  });

  return await findWebinarById(id);
}

export async function findAllWebinars() {
  return await db.select().from(webinars).orderBy(desc(webinars.createdAt));
}

export async function findWebinarById(id) {
  const [webinar] = await db.select().from(webinars).where(eq(webinars.id, id));

  return webinar ?? null;
}

export async function findWebinarBySlug(slug) {
  const [webinar] = await db
    .select()
    .from(webinars)
    .where(and(eq(webinars.slug, slug), eq(webinars.status, "PUBLISHED")));

  return webinar ?? null;
}

export async function updateWebinar(id, data) {
  await db.update(webinars).set(data).where(eq(webinars.id, id));

  return await findWebinarById(id);
}

export async function deleteWebinar(id) {
  await db.delete(webinars).where(eq(webinars.id, id));
}
