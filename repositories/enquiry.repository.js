import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { and, count, desc, eq, like, or } from "drizzle-orm";

export async function createEnquiry(data) {
  const id = crypto.randomUUID();

  await db.insert(enquiries).values({ id, ...data });

  return await findEnquiryById(id);
}

export async function findEnquiryById(id) {
  const [enquiry] = await db
    .select()
    .from(enquiries)
    .where(eq(enquiries.id, id));

  return enquiry ?? null;
}

export async function findEnquiries({
  page = 1,
  limit = 20,
  status,
  search,
  webinarId,
} = {}) {
  const conditions = [];

  if (status) conditions.push(eq(enquiries.status, status));
  if (webinarId) conditions.push(eq(enquiries.webinarId, webinarId));
  if (search) {
    conditions.push(
      or(
        like(enquiries.fullName, `%${search}%`),
        like(enquiries.whatsappNumber, `%${search}%`),
        like(enquiries.message, `%${search}%`),
      ),
    );
  }

  const currentPage = Math.max(Number(page) || 1, 1);
  const pageLimit = Math.min(Math.max(Number(limit) || 20, 1), 100);
  const offset = (currentPage - 1) * pageLimit;
  const whereCondition = conditions.length > 0 ? and(...conditions) : undefined;

  const [data, totalResult] = await Promise.all([
    db
      .select()
      .from(enquiries)
      .where(whereCondition)
      .orderBy(desc(enquiries.createdAt))
      .limit(pageLimit)
      .offset(offset),

    db.select({ total: count() }).from(enquiries).where(whereCondition),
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

export async function updateEnquiry(id, data) {
  await db.update(enquiries).set(data).where(eq(enquiries.id, id));

  return await findEnquiryById(id);
}

export async function deleteEnquiry(id) {
  return await db.delete(enquiries).where(eq(enquiries.id, id));
}
