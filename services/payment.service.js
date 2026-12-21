import crypto from "crypto";
import { and, eq } from "drizzle-orm";

import { db } from "@/db";
import { payments, registrations } from "@/db/schema";

import {
  createPayment,
  findPaymentById,
  findPaymentByMerchantOrderId,
  findLatestPaymentByRegistrationId,
  findPaymentsByRegistrationId,
  updatePayment,
} from "@/repositories/payment.repository";

import { findRegistrationById } from "@/repositories/register.repository";
import { findWebinarById } from "@/repositories/webinar.repository";
import { razorpayClient } from "@/lib/razorpay/client";
import { sendPaymentWhatsAppConfirmation } from "@/lib/whatsapp";

const PAYMENT_STATUS = {
  PENDING: "PENDING",
  SUCCESS: "SUCCESS",
  FAILED: "FAILED",
  CANCELLED: "CANCELLED",
  REFUNDED: "REFUNDED",
};

const REGISTRATION_STATUS = {
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED",
  CANCELLED: "CANCELLED",
};

function convertToPaise(amount) {
  const value = String(amount ?? "").trim();

  if (!value) throw new Error("Invalid payment amount");

  if (!/^\d+(\.\d{1,2})?$/.test(value)) throw new Error("Invalid payment amount");

  const [rupees, paise = ""] = value.split(".");
  const normalizedPaise = `${paise}00`.slice(0, 2);
  const result = Number(rupees) * 100 + Number(normalizedPaise);

  if (!Number.isSafeInteger(result) || result <= 0) {
    throw new Error("Invalid payment amount");
  }

  return result;
}

function generateMerchantOrderId() {
  return `FBU-${crypto.randomUUID()}`;
}

function serializeForDatabase(value) {
  if (value === undefined) return null;
  try {
    return JSON.parse(JSON.stringify(value));
  } catch {
    return { serializationError: true, message: "Unable to serialize response" };
  }
}

export async function createPaymentForRegistration(registrationId) {
  if (!registrationId?.trim()) throw new Error("Registration ID is required");

  const registration = await findRegistrationById(registrationId);
  if (!registration) throw new Error("Registration not found");

  if (registration.status === REGISTRATION_STATUS.CONFIRMED) {
    throw new Error("This registration has already been confirmed");
  }

  if (registration.status === REGISTRATION_STATUS.CANCELLED) {
    throw new Error("This registration has been cancelled");
  }

  const webinar = await findWebinarById(registration.webinarId);
  if (!webinar) throw new Error("Webinar not found");

  if (webinar.status !== "PUBLISHED") {
    throw new Error("Payment is not available for this webinar");
  }

  const amountInPaise = convertToPaise(webinar.price);

  const latestPayment = await findLatestPaymentByRegistrationId(registrationId);

  if (latestPayment) {
    if (latestPayment.status === PAYMENT_STATUS.SUCCESS) {
      throw new Error("This registration has already been paid");
    }

    if (latestPayment.status === PAYMENT_STATUS.PENDING) {
      const razorpayOrderId = latestPayment.razorpayOrderId;

      if (razorpayOrderId) {
        try {
          const order = await razorpayClient.orders.fetch(razorpayOrderId);

          if (order.status === "paid") {
            await confirmSuccessfulPayment(latestPayment, {
              razorpayOrderId,
              amount: order.amount,
            });
            throw new Error("This registration has already been paid");
          }

          if (order.status === "created" || order.status === "attempted") {
            return {
              success: true,
              paymentId: latestPayment.id,
              merchantOrderId: latestPayment.merchantOrderId,
              razorpayOrderId,
              amount: webinar.price,
              currency: webinar.currency,
              status: PAYMENT_STATUS.PENDING,
              keyId: process.env.RAZORPAY_KEY_ID,
            };
          }
        } catch (error) {
          if (error.message === "This registration has already been paid") throw error;
          console.error("Unable to verify existing Razorpay order:", error);
        }
      }

      await updatePayment(latestPayment.id, { status: PAYMENT_STATUS.FAILED });
    }
  }

  const merchantOrderId = generateMerchantOrderId();

  const payment = await createPayment({
    registrationId,
    merchantOrderId,
    amount: webinar.price,
    currency: webinar.currency,
    status: PAYMENT_STATUS.PENDING,
  });

  try {
    const order = await razorpayClient.orders.create({
      amount: amountInPaise,
      currency: webinar.currency,
      receipt: merchantOrderId,
    });

    await updatePayment(payment.id, {
      razorpayOrderId: order.id,
      paymentResponse: serializeForDatabase({ orderId: order.id }),
    });

    return {
      success: true,
      paymentId: payment.id,
      merchantOrderId,
      razorpayOrderId: order.id,
      amount: webinar.price,
      currency: webinar.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    };
  } catch (error) {
    console.error("Razorpay order creation failed:", error);

    await updatePayment(payment.id, {
      status: PAYMENT_STATUS.FAILED,
      paymentResponse: serializeForDatabase({
        error: error instanceof Error ? error.message : String(error),
      }),
    });

    throw new Error("Unable to initiate payment");
  }
}

async function confirmSuccessfulPayment(payment, data) {
  const transitioned = await db.transaction(async (tx) => {
    const paymentUpdate = await tx
      .update(payments)
      .set({
        status: PAYMENT_STATUS.SUCCESS,
        razorpayOrderId: data.razorpayOrderId ?? payment.razorpayOrderId,
        paymentResponse: serializeForDatabase(data),
        paidAt: new Date(),
      })
      .where(
        and(
          eq(payments.id, payment.id),
          eq(payments.status, PAYMENT_STATUS.PENDING),
        ),
      );

    if (paymentUpdate[0]?.affectedRows === 0) return false;

    await tx
      .update(registrations)
      .set({ status: REGISTRATION_STATUS.CONFIRMED })
      .where(
        and(
          eq(registrations.id, payment.registrationId),
          eq(registrations.status, REGISTRATION_STATUS.PENDING),
        ),
      );
    return true;
  });

  if (transitioned) {
    try {
      const registration = await findRegistrationById(payment.registrationId);
      const webinar = registration ? await findWebinarById(registration.webinarId) : null;
      if (registration && webinar) {
        const result = await sendPaymentWhatsAppConfirmation({
          fullName: registration.fullName,
          whatsappNumber: registration.whatsappNumber,
          webinarName: webinar.title,
          amount: payment.amount,
          currency: payment.currency,
          paymentId: payment.id,
        });
        if (!result.sent) console.warn(`[payment:${payment.id}] WhatsApp confirmation skipped: ${result.reason}`);
      }
    } catch (error) {
      console.error(`[payment:${payment.id}] WhatsApp confirmation failed:`, error instanceof Error ? error.message : "Unknown WhatsApp error");
    }
  }
}

export async function checkPaymentStatus(merchantOrderId) {
  if (!merchantOrderId?.trim()) throw new Error("Merchant order ID is required");

  const payment = await findPaymentByMerchantOrderId(merchantOrderId.trim());
  if (!payment) throw new Error("Payment not found");

  if (payment.status === PAYMENT_STATUS.SUCCESS) {
    return {
      success: true,
      paymentId: payment.id,
      merchantOrderId: payment.merchantOrderId,
      status: PAYMENT_STATUS.SUCCESS,
      amount: payment.amount,
      currency: payment.currency,
    };
  }

  if (payment.razorpayOrderId) {
    try {
      const order = await razorpayClient.orders.fetch(payment.razorpayOrderId);

      if (order.status === "paid" && payment.status !== PAYMENT_STATUS.SUCCESS) {
        await confirmSuccessfulPayment(payment, {
          razorpayOrderId: payment.razorpayOrderId,
          amount: order.amount,
        });

        return {
          success: true,
          paymentId: payment.id,
          merchantOrderId: payment.merchantOrderId,
          status: PAYMENT_STATUS.SUCCESS,
          amount: payment.amount,
          currency: payment.currency,
        };
      }
    } catch (error) {
      console.error("Unable to fetch Razorpay order status:", error);
    }
  }

  return {
    success: true,
    paymentId: payment.id,
    merchantOrderId: payment.merchantOrderId,
    status: payment.status,
    amount: payment.amount,
    currency: payment.currency,
  };
}

export async function processRazorpayWebhook({ signature, rawBody }) {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

  if (!webhookSecret) throw new Error("RAZORPAY_WEBHOOK_SECRET is not configured");

  const expectedSignature = crypto
    .createHmac("sha256", webhookSecret)
    .update(rawBody)
    .digest("hex");

  if (expectedSignature !== signature) {
    throw new Error("Invalid Razorpay webhook signature");
  }

  const event = JSON.parse(rawBody);
  const eventType = event.event;

  if (eventType !== "payment.captured" && eventType !== "order.paid") {
    return { success: true, ignored: true };
  }

  const razorpayOrderId =
    event.payload?.payment?.entity?.order_id ??
    event.payload?.order?.entity?.id;

  if (!razorpayOrderId) throw new Error("Order ID missing from webhook payload");

  const payment = await findPaymentByMerchantOrderId(
    event.payload?.order?.entity?.receipt ?? razorpayOrderId,
  );

  // fallback: find by razorpayOrderId via order fetch
  let resolvedPayment = payment;

  if (!resolvedPayment) {
    const { findPaymentByRazorpayOrderId } = await import(
      "@/repositories/payment.repository"
    );
    resolvedPayment = await findPaymentByRazorpayOrderId(razorpayOrderId);
  }

  if (!resolvedPayment) {
    console.error("Webhook received for unknown order", { razorpayOrderId });
    throw new Error("Payment not found");
  }

  if (resolvedPayment.status === PAYMENT_STATUS.SUCCESS) {
    return { success: true, alreadyProcessed: true };
  }

  await confirmSuccessfulPayment(resolvedPayment, {
    razorpayOrderId,
    webhookEvent: eventType,
    payload: serializeForDatabase(event.payload),
  });

  return {
    success: true,
    alreadyProcessed: false,
    paymentId: resolvedPayment.id,
    status: PAYMENT_STATUS.SUCCESS,
  };
}

export async function getPaymentById(id) {
  if (!id?.trim()) throw new Error("Payment ID is required");
  const payment = await findPaymentById(id);
  if (!payment) throw new Error("Payment not found");
  return payment;
}

export async function getPaymentByMerchantOrderId(merchantOrderId) {
  if (!merchantOrderId?.trim()) throw new Error("Merchant order ID is required");
  const payment = await findPaymentByMerchantOrderId(merchantOrderId.trim());
  if (!payment) throw new Error("Payment not found");
  return payment;
}

export async function getRegistrationPayments(registrationId) {
  if (!registrationId?.trim()) throw new Error("Registration ID is required");
  const registration = await findRegistrationById(registrationId);
  if (!registration) throw new Error("Registration not found");
  return await findPaymentsByRegistrationId(registrationId);
}
