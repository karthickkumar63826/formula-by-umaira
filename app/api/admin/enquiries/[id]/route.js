import { NextResponse } from "next/server";

import { updateEnquiryStatus, deleteEnquiryService } from "@/services/enquiry.service";

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const { status } = await request.json();

    const enquiry = await updateEnquiryStatus(id, status);

    return NextResponse.json(
      { success: true, message: "Enquiry updated", data: enquiry },
      { status: 200 },
    );
  } catch (error) {
    const message = error.message || "Failed to update enquiry";
    const statusCode = message.includes("not found") ? 404 : message.includes("Invalid") ? 400 : 500;

    return NextResponse.json({ success: false, message }, { status: statusCode });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    const result = await deleteEnquiryService(id);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    const message = error.message || "Failed to delete enquiry";
    const statusCode = message.includes("not found") ? 404 : 500;

    return NextResponse.json({ success: false, message }, { status: statusCode });
  }
}
