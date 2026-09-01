import { NextResponse } from "next/server";

import { getRegistrations } from "@/services/register.service";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const page = searchParams.get("page");
    const limit = searchParams.get("limit");
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const webinarId = searchParams.get("webinarId");

    const result = await getRegistrations({
      page,
      limit,
      status,
      search,
      webinarId,
    });

    return NextResponse.json(
      {
        success: true,
        data: result.data,
        pagination: result.pagination,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error("Get Registrations Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to fetch registrations",
      },
      {
        status: 500,
      },
    );
  }
}
