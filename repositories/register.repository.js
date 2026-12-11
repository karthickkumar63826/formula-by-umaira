import { db } from "@/db";
import { registrations } from "@/db/schema";
import { eq, and, desc, like, or, count } from "drizzle-orm";

export async function createRegistration(data) {
  const id = crypto.randomUUID();

  await db.insert(registrations).values({
    id,
    ...data,
  });

  return await findRegistrationById(id);
}

export async function findRegistrationById(id) {
  const [registration] = await db
    .select()
    .from(registrations)
    .where(eq(registrations.id, id));

  return registration ?? null;
}

export async function findRegistrations({
  webinarId,
  status,
  search,
  page = 1,
  limit = 10,
} = {}) {
  const conditions = [];

  if (webinarId) {
    conditions.push(eq(registrations.webinarId, webinarId));
  }

  if (status) {
    conditions.push(eq(registrations.status, status));
  }

  if (search?.trim()) {
    conditions.push(
      or(
        like(registrations.fullName, `%${search.trim()}%`),
        like(registrations.whatsappNumber, `%${search.trim()}%`),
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
      .from(registrations)
      .where(whereCondition)
      .orderBy(desc(registrations.createdAt))
      .limit(pageLimit)
      .offset(offset),

    db
      .select({
        total: count(),
      })
      .from(registrations)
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

export async function findRegistrationsByWebinarId(webinarId) {
  return await db
    .select()
    .from(registrations)
    .where(eq(registrations.webinarId, webinarId))
    .orderBy(desc(registrations.createdAt));
}

export async function findRegistrationByWebinarAndWhatsapp(
  webinarId,
  whatsappNumber,
) {
  const [registration] = await db
    .select()
    .from(registrations)
    .where(
      and(
        eq(registrations.webinarId, webinarId),
        eq(registrations.whatsappNumber, whatsappNumber),
      ),
    );

  return registration ?? null;
}

export async function findActiveRegistrationByWebinarAndWhatsapp(
  webinarId,
  whatsappNumber,
) {
  const [registration] = await db
    .select()
    .from(registrations)
    .where(
      and(
        eq(registrations.webinarId, webinarId),
        eq(registrations.whatsappNumber, whatsappNumber),
        or(
          eq(registrations.status, "PENDING"),
          eq(registrations.status, "CONFIRMED"),
        ),
      ),
    );

  return registration ?? null;
}

export async function countConfirmedRegistrationsByWebinarId(webinarId) {
  const [result] = await db
    .select({
      total: count(),
    })
    .from(registrations)
    .where(
      and(
        eq(registrations.webinarId, webinarId),
        eq(registrations.status, "CONFIRMED"),
      ),
    );

  return result?.total ?? 0;
}

export async function updateRegistration(id, data) {
  await db.update(registrations).set(data).where(eq(registrations.id, id));

  return await findRegistrationById(id);
}

export async function deleteRegistration(id) {
  return await db.delete(registrations).where(eq(registrations.id, id));
}
