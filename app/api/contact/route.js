import { NextResponse } from "next/server";
import { submitContactEnquiry } from "@/services/contact-enquiry.service";

export async function POST(request) {
  try {
    const body = await request.json();
    const enquiry = await submitContactEnquiry(body);
    return NextResponse.json({ success: true, message: "Enquiry submitted successfully", data: enquiry }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to submit enquiry";
    const status = message.includes("required") || message.includes("Invalid") || message.includes("cannot exceed") ? 400 : 500;
    return NextResponse.json({ success: false, message }, { status });
  }
}
