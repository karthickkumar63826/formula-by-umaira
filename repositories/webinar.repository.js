import { db } from "@/db";
import { webinars } from "@/db/schema";
import { and, desc, like, or, count, eq, lt } from "drizzle-orm";

export async function createWebinar(data) {
  const id = crypto.randomUUID();

  await db.insert(webinars).values({
    id,
    ...data,
  });

  return await findWebinarById(id);
}

export async function findAllWebinars({
  status,
  search,
  page = 1,
  limit = 10,
} = {}) {
  const conditions = [];

  if (status) {
    conditions.push(eq(webinars.status, status));
  }

  if (search?.trim()) {
    conditions.push(
      or(
        like(webinars.title, `%${search.trim()}%`),
        like(webinars.slug, `%${search.trim()}%`),
      ),
    );
  }

  const currentPage = Math.max(Number(page) || 1, 1);

  const pageLimit = Math.min(Math.max(Number(limit) || 10, 1), 100);

  const offset = (currentPage - 1) * pageLimit;

  const whereCondition = conditions.length > 0 ? and(...conditions) : undefined;

  const [data, totalResult] = await Promise.all([
    db
      .select()
      .from(webinars)
      .where(whereCondition)
      .orderBy(desc(webinars.createdAt))
      .limit(pageLimit)
      .offset(offset),

    db
      .select({
        total: count(),
      })
      .from(webinars)
      .where(whereCondition),
  ]);

  const total = totalResult[0]?.total ?? 0;

  return {
    data,

    pagination: {
      page: currentPage,
      limit: pageLimit,
      total,
      totalPages: Math.ceil(total / pageLimit),
    },
  };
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

export async function markStaleWebinarsCompleted() {
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
  await db
    .update(webinars)
    .set({ status: "COMPLETED" })
    .where(and(eq(webinars.status, "PUBLISHED"), lt(webinars.startAt, cutoff)));
}
