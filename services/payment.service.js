import crypto from "crypto";
import { StandardCheckoutPayRequest } from "@phonepe-pg/pg-sdk-node";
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

import { phonePeClient } from "@/lib/phonepe/client";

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

const PHONEPE_STATE = {
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
};

function convertToPaise(amount) {
  const value = String(amount ?? "").trim();

  if (!value) {
    throw new Error("Invalid payment amount");
  }

  if (!/^\d+(\.\d{1,2})?$/.test(value)) {
    throw new Error("Invalid payment amount");
  }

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
  if (value === undefined) {
    return null;
  }

  try {
    return JSON.parse(JSON.stringify(value));
  } catch {
    return {
      serializationError: true,
      message: "Unable to serialize PhonePe response",
    };
  }
}

function buildPaymentReturnUrl(merchantOrderId) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!appUrl) {
    throw new Error("NEXT_PUBLIC_APP_URL is not configured");
  }

  return new URL(
    `/payment/return?orderId=${encodeURIComponent(merchantOrderId)}`,
    appUrl,
  ).toString();
}

export async function createPaymentForRegistration(registrationId) {
  if (!registrationId?.trim()) {
    throw new Error("Registration ID is required");
  }

  const registration = await findRegistrationById(registrationId);

  if (!registration) {
    throw new Error("Registration not found");
  }

  if (registration.status === REGISTRATION_STATUS.CONFIRMED) {
    throw new Error("This registration has already been confirmed");
  }

  if (registration.status === REGISTRATION_STATUS.CANCELLED) {
    throw new Error("This registration has been cancelled");
  }

  const webinar = await findWebinarById(registration.webinarId);

  if (!webinar) {
    throw new Error("Webinar not found");
  }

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
      try {
        const phonePeStatus = await phonePeClient.getOrderStatus(
          latestPayment.merchantOrderId,
        );

        const state = phonePeStatus?.state;

        if (state === PHONEPE_STATE.COMPLETED) {
          await confirmSuccessfulPayment(latestPayment, phonePeStatus);

          throw new Error("This registration has already been paid");
        }

        if (state === PHONEPE_STATE.FAILED) {
          await updatePayment(latestPayment.id, {
            status: PAYMENT_STATUS.FAILED,
            paymentResponse: serializeForDatabase({
              previousStatus: phonePeStatus,
            }),
          });
        }

        if (
          state !== PHONEPE_STATE.COMPLETED &&
          state !== PHONEPE_STATE.FAILED
        ) {
          return {
            success: true,
            paymentId: latestPayment.id,
            merchantOrderId: latestPayment.merchantOrderId,
            status: PAYMENT_STATUS.PENDING,
            message: "A payment is already in progress",
            checkoutUrl:
              latestPayment.paymentResponse?.redirectUrl ?? null,
          };
        }
      } catch (error) {
        if (
          error instanceof Error &&
          error.message === "This registration has already been paid"
        ) {
          throw error;
        }

        console.error("Unable to verify existing PhonePe payment:", error);

        throw new Error(
          "Unable to verify the existing payment. Please try again.",
        );
      }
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
    const redirectUrl = buildPaymentReturnUrl(merchantOrderId);

    const paymentRequest = StandardCheckoutPayRequest.builder()
      .merchantOrderId(merchantOrderId)
      .amount(amountInPaise)
      .redirectUrl(redirectUrl)
      .build();

    const phonePeResponse = await phonePeClient.pay(paymentRequest);

    if (!phonePeResponse?.redirectUrl) {
      throw new Error("PhonePe did not return a checkout URL");
    }

    await updatePayment(payment.id, {
      paymentResponse: serializeForDatabase({
        redirectUrl: phonePeResponse.redirectUrl,
      }),
    });

    return {
      success: true,
      paymentId: payment.id,
      merchantOrderId,
      amount: webinar.price,
      currency: webinar.currency,
      checkoutUrl: phonePeResponse.redirectUrl,
    };
  } catch (error) {
    console.error("PhonePe payment initiation failed:", error);

    await updatePayment(payment.id, {
      status: PAYMENT_STATUS.FAILED,
      paymentResponse: serializeForDatabase({
        error: error instanceof Error ? error.message : String(error),
      }),
    });

    throw new Error("Unable to initiate payment");
  }
}

async function confirmSuccessfulPayment(
  payment,
  phonePeOrderStatus,
  callbackData = null,
) {
  if (phonePeOrderStatus?.state !== PHONEPE_STATE.COMPLETED) {
    throw new Error("PhonePe payment is not completed");
  }

  if (
    phonePeOrderStatus?.amount !== undefined &&
    phonePeOrderStatus?.amount !== null
  ) {
    const expectedAmount = convertToPaise(payment.amount);

    const receivedAmount = Number(phonePeOrderStatus.amount);

    if (
      !Number.isSafeInteger(receivedAmount) ||
      receivedAmount !== expectedAmount
    ) {
      console.error("PhonePe payment amount mismatch", {
        merchantOrderId: payment.merchantOrderId,
        expectedAmount,
        receivedAmount,
      });

      throw new Error("Payment amount mismatch");
    }
  }

  await db.transaction(async (tx) => {
    const paymentUpdate = await tx
      .update(payments)
      .set({
        status: PAYMENT_STATUS.SUCCESS,

        phonePeOrderId: phonePeOrderStatus?.orderId ?? null,

        paymentResponse: serializeForDatabase({
          callback: callbackData,
          verifiedOrderStatus: phonePeOrderStatus,
        }),

        paidAt: new Date(),
      })
      .where(
        and(
          eq(payments.id, payment.id),
          eq(payments.status, PAYMENT_STATUS.PENDING),
        ),
      );

    if (paymentUpdate[0]?.affectedRows === 0) {
      return;
    }

    await tx
      .update(registrations)
      .set({
        status: REGISTRATION_STATUS.CONFIRMED,
      })
      .where(
        and(
          eq(registrations.id, payment.registrationId),
          eq(registrations.status, REGISTRATION_STATUS.PENDING),
        ),
      );
  });
}

export async function getPaymentById(id) {
  if (!id?.trim()) {
    throw new Error("Payment ID is required");
  }

  const payment = await findPaymentById(id);

  if (!payment) {
    throw new Error("Payment not found");
  }

  return payment;
}

export async function getPaymentByMerchantOrderId(merchantOrderId) {
  if (!merchantOrderId?.trim()) {
    throw new Error("Merchant order ID is required");
  }

  const payment = await findPaymentByMerchantOrderId(merchantOrderId.trim());

  if (!payment) {
    throw new Error("Payment not found");
  }

  return payment;
}

export async function checkPaymentStatus(merchantOrderId) {
  if (!merchantOrderId?.trim()) {
    throw new Error("Merchant order ID is required");
  }

  const normalizedOrderId = merchantOrderId.trim();

  const payment = await findPaymentByMerchantOrderId(normalizedOrderId);

  if (!payment) {
    throw new Error("Payment not found");
  }

  const phonePeStatus = await phonePeClient.getOrderStatus(normalizedOrderId);

  if (
    phonePeStatus?.state === PHONEPE_STATE.COMPLETED &&
    payment.status !== PAYMENT_STATUS.SUCCESS
  ) {
    await confirmSuccessfulPayment(payment, phonePeStatus);

    return {
      success: true,
      paymentId: payment.id,
      merchantOrderId: payment.merchantOrderId,
      status: PAYMENT_STATUS.SUCCESS,
      amount: payment.amount,
      currency: payment.currency,
    };
  }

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

  return {
    success: true,
    paymentId: payment.id,
    merchantOrderId: payment.merchantOrderId,
    status: payment.status,
    phonePeState: phonePeStatus?.state ?? null,
    amount: payment.amount,
    currency: payment.currency,
  };
}

export async function getRegistrationPayments(registrationId) {
  if (!registrationId?.trim()) {
    throw new Error("Registration ID is required");
  }

  const registration = await findRegistrationById(registrationId);

  if (!registration) {
    throw new Error("Registration not found");
  }

  return await findPaymentsByRegistrationId(registrationId);
}

export async function processPhonePeWebhook({ authorization, rawBody }) {
  if (!authorization) {
    throw new Error("PhonePe authorization header is required");
  }

  if (!rawBody) {
    throw new Error("PhonePe webhook body is required");
  }

  const username = process.env.PHONEPE_CALLBACK_USERNAME;

  const password = process.env.PHONEPE_CALLBACK_PASSWORD;

  if (!username) {
    throw new Error("PHONEPE_CALLBACK_USERNAME is not configured");
  }

  if (!password) {
    throw new Error("PHONEPE_CALLBACK_PASSWORD is not configured");
  }

  let callbackResponse;

  try {
    callbackResponse = phonePeClient.validateCallback(
      username,
      password,
      authorization,
      rawBody,
    );
  } catch (error) {
    console.error("PhonePe callback validation failed:", error);

    throw new Error("Invalid PhonePe callback");
  }

  if (!callbackResponse?.payload) {
    throw new Error("Invalid PhonePe callback payload");
  }

  const merchantOrderId = callbackResponse.payload.orderId;

  const callbackState = callbackResponse.payload.state;

  const callbackEvent = callbackResponse.event;

  if (!merchantOrderId) {
    throw new Error("Merchant order ID missing from PhonePe callback");
  }

  const payment = await findPaymentByMerchantOrderId(merchantOrderId);

  if (!payment) {
    console.error("PhonePe callback received for unknown order", {
      merchantOrderId,
    });

    throw new Error("Payment not found");
  }

  if (payment.status === PAYMENT_STATUS.SUCCESS) {
    return {
      success: true,
      alreadyProcessed: true,
      paymentId: payment.id,
      merchantOrderId,
      status: PAYMENT_STATUS.SUCCESS,
    };
  }

  let parsedCallback;

  try {
    parsedCallback = JSON.parse(rawBody);
  } catch {
    parsedCallback = null;
  }

  let phonePeOrderStatus;

  try {
    phonePeOrderStatus = await phonePeClient.getOrderStatus(merchantOrderId);
  } catch (error) {
    console.error("Unable to fetch PhonePe order status", {
      merchantOrderId,
      error,
    });

    throw new Error("Unable to verify PhonePe payment status");
  }

  const verifiedState = phonePeOrderStatus?.state;

  if (verifiedState === PHONEPE_STATE.COMPLETED) {
    await confirmSuccessfulPayment(payment, phonePeOrderStatus, {
      callback: parsedCallback,
      callbackState,
      callbackEvent,
    });

    return {
      success: true,
      alreadyProcessed: false,
      paymentId: payment.id,
      merchantOrderId,
      status: PAYMENT_STATUS.SUCCESS,
    };
  }

  if (verifiedState === PHONEPE_STATE.FAILED) {
    await updatePayment(payment.id, {
      status: PAYMENT_STATUS.FAILED,

      paymentResponse: serializeForDatabase({
        callback: parsedCallback,
        callbackState,
        callbackEvent,
        verifiedOrderStatus: phonePeOrderStatus,
      }),
    });

    return {
      success: true,
      alreadyProcessed: false,
      paymentId: payment.id,
      merchantOrderId,
      status: PAYMENT_STATUS.FAILED,
    };
  }

  await updatePayment(payment.id, {
    paymentResponse: serializeForDatabase({
      callback: parsedCallback,
      callbackState,
      callbackEvent,
      verifiedOrderStatus: phonePeOrderStatus,
    }),
  });

  return {
    success: true,
    alreadyProcessed: false,
    paymentId: payment.id,
    merchantOrderId,
    status: PAYMENT_STATUS.PENDING,
  };
}
