import { NextResponse } from "next/server";

import { getWebinarBySlug } from "@/services/webinar.service";

export async function GET(request, { params }) {
  try {
    const { slug } = await params;

    const webinar = await getWebinarBySlug(slug);

    return NextResponse.json(
      {
        success: true,
        data: webinar,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error("Get Public Webinar Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Webinar not found",
      },
      {
        status: 404,
      },
    );
  }
}
