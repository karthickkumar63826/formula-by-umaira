import { NextResponse } from "next/server";
import { updateWebinarStatus } from "@/services/webinar.service";

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;

    const body = await request.json();

    const { status } = body;

    if (!status) {
      return NextResponse.json(
        {
          success: false,
          message: "Status is required",
        },
        {
          status: 400,
        },
      );
    }

    const webinar = await updateWebinarStatus(id, status);

    return NextResponse.json(
      {
        success: true,
        message: "Webinar status updated successfully",
        data: webinar,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error("Update Webinar Status Error:", error);

    const statusCode =
      error.message === "Webinar not found" ||
      error.message === "Invalid webinar status"
        ? 400
        : 500;

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to update webinar status",
      },
      {
        status: statusCode,
      },
    );
  }
}
