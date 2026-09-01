import { registerForWebinar } from "@/services/register.service";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();

    const { slug, ...registrationData } = body;

    if (!slug) {
      return NextResponse.json(
        { success: false, message: "Webinar slug is required" },
        { status: 400 },
      );
    }

    const registration = await registerForWebinar(slug, registrationData);

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful",
        data: registration,
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    console.error("Registration Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to register for webinar",
      },
      {
        status: 500,
      },
    );
  }
}
