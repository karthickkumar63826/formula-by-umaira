import { NextResponse } from "next/server";

import { updateWebinarSection } from "@/services/webinar.service";

export async function PATCH(request, { params }) {
  try {
    const { id, section } = await params;

    const data = await request.json();

    if (!data) {
      return NextResponse.json(
        {
          success: false,
          message: "Section data is required",
        },
        {
          status: 400,
        },
      );
    }

    const webinar = await updateWebinarSection(id, section, data);

    return NextResponse.json(
      {
        success: true,
        message: `${section} updated successfully`,
        data: webinar,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error("Update Webinar Section Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to update webinar section",
      },
      {
        status: 500,
      },
    );
  }
}
