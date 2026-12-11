import {
  getAllWebinars,
  createWebinarService,
} from "@/services/webinar.service";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const page = searchParams.get("page");
    const limit = searchParams.get("limit");

    const status = searchParams.get("status");
    const search = searchParams.get("search");

    const result = await getAllWebinars({
      page,
      limit,
      status,
      search,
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
    console.error("Get Webinars Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to fetch webinars",
      },
      {
        status: 500,
      },
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    const createdBy = request.headers.get("x-user-id");

    const webinar = await createWebinarService(body, createdBy);

    return NextResponse.json(
      {
        success: true,
        message: "Webinar created successfully",
        data: webinar,
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to create webinar",
      },
      {
        status: 500,
      },
    );
  }
}
