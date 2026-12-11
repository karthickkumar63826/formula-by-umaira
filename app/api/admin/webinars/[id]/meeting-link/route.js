import { NextResponse } from "next/server";
import { findWebinarById } from "@/repositories/webinar.repository";
import { findRegistrationsByWebinarId } from "@/repositories/register.repository";
import { sendMeetingLinkWhatsApp } from "@/lib/whatsapp";

export async function POST(request, { params }) {
  try {
    const { id } = await params;
    const { meetingLink } = await request.json();
    let parsedLink;
    try {
      parsedLink = new URL(meetingLink);
    } catch {
      throw new Error("Enter a valid meeting link");
    }
    if (!["https:", "http:"].includes(parsedLink.protocol))
      throw new Error("Meeting link must use HTTP or HTTPS");

    const webinar = await findWebinarById(id);
    if (!webinar) throw new Error("Webinar not found");
    const registrations = await findRegistrationsByWebinarId(id);
    const confirmed = registrations.filter(
      (registration) => registration.status === "CONFIRMED",
    );
    const results = await Promise.all(
      confirmed.map(async (registration) => {
        try {
          const result = await sendMeetingLinkWhatsApp({
            fullName: registration.fullName,
            whatsappNumber: registration.whatsappNumber,
            webinarName: webinar.title,
            meetingLink: parsedLink.toString(),
          });
          return { sent: result.sent, skipped: !result.sent };
        } catch (error) {
          console.error(
            `[registration:${registration.id}] Meeting link WhatsApp failed:`,
            error instanceof Error ? error.message : "Unknown WhatsApp error",
          );
          return { sent: false, failed: true };
        }
      }),
    );
    return NextResponse.json({
      success: true,
      data: {
        recipients: confirmed.length,
        sent: results.filter((result) => result.sent).length,
        skipped: results.filter((result) => result.skipped).length,
        failed: results.filter((result) => result.failed).length,
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to share meeting link",
      },
      { status: 400 },
    );
  }
}
