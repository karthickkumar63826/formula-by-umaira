import { NextResponse } from "next/server";

import { submitEnquiry } from "@/services/enquiry.service";

export async function POST(request) {
  try {
    const body = await request.json();

    const enquiry = await submitEnquiry(body);

    return NextResponse.json(
      { success: true, message: "Enquiry submitted successfully", data: enquiry },
      { status: 201 },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to submit enquiry";

    const status = message.includes("required") || message.includes("cannot exceed") || message.includes("Invalid")
      ? 400
      : 500;

    return NextResponse.json({ success: false, message }, { status });
  }
}
