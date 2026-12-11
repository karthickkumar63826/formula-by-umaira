import { db } from "@/db";
import { payments } from "@/db/schema";
import { and, count, desc, eq } from "drizzle-orm";

export async function createPayment(data) {
  const id = crypto.randomUUID();

  await db.insert(payments).values({
    id,
    ...data,
  });

  return await findPaymentById(id);
}

export async function findPaymentById(id) {
  const [payment] = await db.select().from(payments).where(eq(payments.id, id));

  return payment ?? null;
}

export async function findPaymentByMerchantOrderId(merchantOrderId) {
  const [payment] = await db
    .select()
    .from(payments)
    .where(eq(payments.merchantOrderId, merchantOrderId));

  return payment ?? null;
}

export async function findPaymentByRazorpayOrderId(razorpayOrderId) {
  const [payment] = await db
    .select()
    .from(payments)
    .where(eq(payments.razorpayOrderId, razorpayOrderId));

  return payment ?? null;
}

export async function findLatestPaymentByRegistrationId(registrationId) {
  const [payment] = await db
    .select()
    .from(payments)
    .where(eq(payments.registrationId, registrationId))
    .orderBy(desc(payments.createdAt))
    .limit(1);

  return payment ?? null;
}

export async function findPaymentsByRegistrationId(registrationId) {
  return await db
    .select()
    .from(payments)
    .where(eq(payments.registrationId, registrationId))
    .orderBy(desc(payments.createdAt));
}

export async function findPayments({
  registrationId,
  status,
  page = 1,
  limit = 10,
} = {}) {
  const conditions = [];

  if (registrationId) {
    conditions.push(eq(payments.registrationId, registrationId));
  }

  if (status) {
    conditions.push(eq(payments.status, status));
  }

  const currentPage = Math.max(Number(page) || 1, 1);

  const pageLimit = Math.min(Math.max(Number(limit) || 10, 1), 100);

  const offset = (currentPage - 1) * pageLimit;

  const whereCondition = conditions.length > 0 ? and(...conditions) : undefined;

  const [data, totalResult] = await Promise.all([
    db
      .select()
      .from(payments)
      .where(whereCondition)
      .orderBy(desc(payments.createdAt))
      .limit(pageLimit)
      .offset(offset),

    db
      .select({
        total: count(),
      })
      .from(payments)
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

export async function updatePayment(id, data) {
  await db.update(payments).set(data).where(eq(payments.id, id));

  return await findPaymentById(id);
}

export async function deletePayment(id) {
  return await db.delete(payments).where(eq(payments.id, id));
}
