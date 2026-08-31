import { NextResponse } from "next/server";

import {
  getWebinarById,
  updateWebinarService,
  removeWebinar,
} from "@/services/webinar.service";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const webinar = await getWebinarById(id);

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
    console.error("Get Webinar Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to fetch webinar",
      },
      {
        status: 500,
      },
    );
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;

    const body = await request.json();

    const webinar = await updateWebinarService(id, body);

    return NextResponse.json(
      {
        success: true,
        message: "Webinar updated successfully",
        data: webinar,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to update webinar",
      },
      {
        status: 500,
      },
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    const result = await removeWebinar(id);

    return NextResponse.json(result, {
      status: 200,
    });
  } catch (error) {
    console.error("Delete Webinar Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to delete webinar",
      },
      {
        status: 500,
      },
    );
  }
}
