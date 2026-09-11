import { NextResponse } from "next/server";

import { processPhonePeWebhook } from "@/services/payment.service";

export async function POST(request) {
  try {
    const rawBody = await request.text();

    const authorization = request.headers.get("authorization");

    if (!authorization) {
      console.error("PhonePe webhook: Authorization header missing");

      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 },
      );
    }

    await processPhonePeWebhook({
      authorization,
      rawBody,
    });

    return NextResponse.json(
      {
        success: true,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("PhonePe webhook error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Webhook processing failed",
      },
      { status: 500 },
    );
  }
}
