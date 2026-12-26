import {
  createContactEnquiry,
  findContactEnquiryById,
  findContactEnquiries,
  updateContactEnquiry,
  deleteContactEnquiry,
} from "@/repositories/contact-enquiry.repository";

const ALLOWED_STATUSES = ["NEW", "CONTACTED", "CLOSED"];

export async function submitContactEnquiry(data) {
  if (!data.fullName?.trim()) throw new Error("Full name is required");
  if (data.fullName.trim().length > 150) throw new Error("Full name cannot exceed 150 characters");
  if (!data.email?.trim()) throw new Error("Email is required");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) throw new Error("Invalid email address");
  if (!data.phone?.trim()) throw new Error("Phone number is required");
  if (data.phone.trim().length > 20) throw new Error("Invalid phone number");
  if (!data.enquiry?.trim()) throw new Error("Enquiry message is required");
  if (data.enquiry.trim().length > 2000) throw new Error("Enquiry cannot exceed 2000 characters");

  return await createContactEnquiry({
    fullName: data.fullName.trim(),
    email: data.email.trim(),
    phone: data.phone.trim(),
    enquiry: data.enquiry.trim(),
  });
}

export async function getContactEnquiries(filters = {}) {
  return await findContactEnquiries(filters);
}

export async function updateContactEnquiryStatus(id, status) {
  if (!ALLOWED_STATUSES.includes(status)) throw new Error("Invalid status");
  const row = await findContactEnquiryById(id);
  if (!row) throw new Error("Contact enquiry not found");
  return await updateContactEnquiry(id, { status });
}

export async function deleteContactEnquiryService(id) {
  const row = await findContactEnquiryById(id);
  if (!row) throw new Error("Contact enquiry not found");
  await deleteContactEnquiry(id);
  return { success: true };
}
