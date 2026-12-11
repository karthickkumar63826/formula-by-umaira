import { NextResponse } from "next/server";

import { getEnquiries } from "@/services/enquiry.service";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const result = await getEnquiries({
      page: searchParams.get("page"),
      limit: searchParams.get("limit"),
      status: searchParams.get("status"),
      search: searchParams.get("search"),
      webinarId: searchParams.get("webinarId"),
    });

    return NextResponse.json(
      { success: true, data: result.data, pagination: result.pagination },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch enquiries" },
      { status: 500 },
    );
  }
}
