import { db } from "@/db";
import { contactEnquiries } from "@/db/schema";
import { and, count, desc, eq, like, or } from "drizzle-orm";

export async function createContactEnquiry(data) {
  const id = crypto.randomUUID();
  await db.insert(contactEnquiries).values({ id, ...data });
  return await findContactEnquiryById(id);
}

export async function findContactEnquiryById(id) {
  const [row] = await db.select().from(contactEnquiries).where(eq(contactEnquiries.id, id));
  return row ?? null;
}

export async function findContactEnquiries({ page = 1, limit = 20, status, search } = {}) {
  const conditions = [];
  if (status) conditions.push(eq(contactEnquiries.status, status));
  if (search) {
    conditions.push(
      or(
        like(contactEnquiries.fullName, `%${search}%`),
        like(contactEnquiries.email, `%${search}%`),
        like(contactEnquiries.phone, `%${search}%`),
        like(contactEnquiries.enquiry, `%${search}%`),
      ),
    );
  }

  const currentPage = Math.max(Number(page) || 1, 1);
  const pageLimit = Math.min(Math.max(Number(limit) || 20, 1), 100);
  const offset = (currentPage - 1) * pageLimit;
  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const [data, totalResult] = await Promise.all([
    db.select().from(contactEnquiries).where(where).orderBy(desc(contactEnquiries.createdAt)).limit(pageLimit).offset(offset),
    db.select({ total: count() }).from(contactEnquiries).where(where),
  ]);

  return {
    data,
    pagination: {
      page: currentPage,
      limit: pageLimit,
      total: totalResult[0]?.total ?? 0,
      totalPages: Math.ceil((totalResult[0]?.total ?? 0) / pageLimit),
    },
  };
}

export async function updateContactEnquiry(id, data) {
  await db.update(contactEnquiries).set(data).where(eq(contactEnquiries.id, id));
  return await findContactEnquiryById(id);
}

export async function deleteContactEnquiry(id) {
  return await db.delete(contactEnquiries).where(eq(contactEnquiries.id, id));
}
