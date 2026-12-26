import { NextResponse } from "next/server";
import { getContactEnquiries } from "@/services/contact-enquiry.service";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const result = await getContactEnquiries({
      page: searchParams.get("page") || 1,
      limit: searchParams.get("limit") || 20,
      status: searchParams.get("status") || undefined,
      search: searchParams.get("search") || undefined,
    });
    return NextResponse.json({ success: true, data: result.data, pagination: result.pagination });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch contact enquiries";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
