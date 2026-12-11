import { NextResponse } from "next/server";

import { checkPaymentStatus } from "@/services/payment.service";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const merchantOrderId = searchParams.get("orderId");

    if (!merchantOrderId) {
      return NextResponse.json(
        {
          success: false,
          message: "Order ID is required",
        },
        { status: 400 },
      );
    }

    const result = await checkPaymentStatus(merchantOrderId);

    return NextResponse.json(
      {
        success: true,
        data: result,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Payment status error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to fetch payment status",
      },
      { status: 500 },
    );
  }
}
