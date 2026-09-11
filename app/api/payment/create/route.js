import { NextResponse } from "next/server";

import { createPaymentForRegistration } from "@/services/payment.service";

export async function POST(request) {
  try {
    const body = await request.json();

    const { registrationId } = body;

    if (!registrationId) {
      return NextResponse.json(
        {
          success: false,
          message: "Registration ID is required",
        },
        { status: 400 },
      );
    }

    const payment = await createPaymentForRegistration(registrationId);

    return NextResponse.json(
      {
        success: true,
        message: "Payment initiated successfully",
        data: payment,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Create payment error:", error);

    const message =
      error instanceof Error ? error.message : "Unable to initiate payment";

    let statusCode = 500;

    if (
      message.includes("required") ||
      message.includes("Invalid payment amount") ||
      message.includes("Payment is not available")
    ) {
      statusCode = 400;
    } else if (
      message.includes("not found") ||
      message.includes("does not exist")
    ) {
      statusCode = 404;
    } else if (
      message.includes("already been paid") ||
      message.includes("already been confirmed") ||
      message.includes("already been cancelled") ||
      message.includes("already in progress")
    ) {
      statusCode = 409;
    }

    return NextResponse.json(
      {
        success: false,
        message,
      },
      { status: statusCode },
    );
  }
}
