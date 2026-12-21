import {
  createEnquiry,
  findEnquiryById,
  findEnquiries,
  updateEnquiry,
  deleteEnquiry,
} from "@/repositories/enquiry.repository";

import {
  findWebinarBySlug,
  findWebinarById,
} from "@/repositories/webinar.repository";
import { sendEnquiryWhatsAppConfirmation } from "@/lib/whatsapp";

const ALLOWED_STATUSES = ["NEW", "CONTACTED", "CLOSED"];

export async function submitEnquiry(data) {
  if (!data.fullName?.trim()) throw new Error("Full name is required");

  if (data.fullName.trim().length > 150) {
    throw new Error("Full name cannot exceed 150 characters");
  }

  if (!data.whatsappNumber?.trim())
    throw new Error("WhatsApp number is required");

  const whatsappNumber = data.whatsappNumber.trim();

  if (whatsappNumber.length > 20) throw new Error("Invalid WhatsApp number");

  if (!data.message?.trim()) throw new Error("Message is required");

  if (data.message.trim().length > 2000) {
    throw new Error("Message cannot exceed 2000 characters");
  }

  if (data.source !== undefined && data.source !== null) {
    if (typeof data.source !== "string" || data.source.length > 100) {
      throw new Error("Invalid source value");
    }
  }

  let webinarId = null;

  if (data.webinarSlug) {
    const webinar = await findWebinarBySlug(data.webinarSlug);
    if (webinar) webinarId = webinar.id;
  }

  if (data.webinarId) {
    const webinar = await findWebinarById(data.webinarId);
    if (webinar) webinarId = webinar.id;
  }

  const enquiry = await createEnquiry({
    fullName: data.fullName.trim(),
    whatsappNumber,
    message: data.message.trim(),
    source: data.source?.trim() || null,
    webinarId,
  });

  try {
    const result = await sendEnquiryWhatsAppConfirmation({
      fullName: enquiry.fullName,
      whatsappNumber: enquiry.whatsappNumber,
      webinarName: webinarId ? (await findWebinarById(webinarId))?.title : null,
      enquiryId: enquiry.id,
    });
    if (!result.sent && result.reason) {
      console.warn(
        `[enquiry:${enquiry.id}] WhatsApp confirmation skipped: ${result.reason}`,
      );
    }
  } catch (error) {
    console.error(
      `[enquiry:${enquiry.id}] WhatsApp confirmation failed:`,
      error instanceof Error ? error.message : "Unknown WhatsApp error",
    );
  }

  return enquiry;
}

export async function getEnquiries(filters = {}) {
  return await findEnquiries(filters);
}

export async function getEnquiryById(id) {
  const enquiry = await findEnquiryById(id);
  if (!enquiry) throw new Error("Enquiry not found");
  return enquiry;
}

export async function updateEnquiryStatus(id, status) {
  if (!ALLOWED_STATUSES.includes(status)) {
    throw new Error("Invalid status. Must be NEW, CONTACTED, or CLOSED");
  }

  const enquiry = await findEnquiryById(id);
  if (!enquiry) throw new Error("Enquiry not found");

  return await updateEnquiry(id, { status });
}

export async function deleteEnquiryService(id) {
  const enquiry = await findEnquiryById(id);
  if (!enquiry) throw new Error("Enquiry not found");

  await deleteEnquiry(id);

  return { success: true, message: "Enquiry deleted successfully" };
}
