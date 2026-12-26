import { NextResponse } from "next/server";
import { updateContactEnquiryStatus, deleteContactEnquiryService } from "@/services/contact-enquiry.service";

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const { status } = await request.json();
    const updated = await updateContactEnquiryStatus(id, status);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update";
    return NextResponse.json({ success: false, message }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await deleteContactEnquiryService(id);
    return NextResponse.json({ success: true, message: "Deleted successfully" });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete";
    return NextResponse.json({ success: false, message }, { status: 400 });
  }
}
