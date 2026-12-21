import {
  createRegistration,
  findRegistrationById,
  findRegistrations,
  findRegistrationsByWebinarId,
  findRegistrationByWebinarAndWhatsapp,
  findActiveRegistrationByWebinarAndWhatsapp,
  countConfirmedRegistrationsByWebinarId,
  updateRegistration,
  deleteRegistration,
} from "@/repositories/register.repository";

import {
  findWebinarById,
  findWebinarBySlug,
} from "@/repositories/webinar.repository";
import { sendRegistrationWhatsAppConfirmation } from "@/lib/whatsapp";

async function notifyRegistration(registration, webinar) {
  try {
    const result = await sendRegistrationWhatsAppConfirmation({
      fullName: registration.fullName,
      whatsappNumber: registration.whatsappNumber,
      webinarName: webinar.title,
      registrationId: registration.id,
    });
    if (!result.sent)
      console.warn(
        `[registration:${registration.id}] WhatsApp confirmation skipped: ${result.reason}`,
      );
  } catch (error) {
    console.error(
      `[registration:${registration.id}] WhatsApp confirmation failed:`,
      error instanceof Error ? error.message : "Unknown WhatsApp error",
    );
  }
}

export async function registerForWebinar(slug, data) {
  const webinar = await findWebinarBySlug(slug);
  const isFreeWebinar = Number(webinar?.price ?? 0) <= 0;

  if (!webinar) {
    throw new Error("Webinar not found");
  }

  if (webinar.status !== "PUBLISHED") {
    throw new Error("Registration is not available for this webinar");
  }

  if (!data.fullName?.trim()) {
    throw new Error("Full name is required");
  }

  if (data.fullName.trim().length > 150) {
    throw new Error("Full name cannot exceed 150 characters");
  }

  const mobileNumber = String(
    data.mobileNumber || data.whatsappNumber || "",
  ).trim();
  const whatsappNumber = String(data.whatsappNumber || mobileNumber).trim();

  if (!mobileNumber || mobileNumber.length > 20) {
    throw new Error("A valid mobile number is required");
  }

  if (whatsappNumber.length > 20) {
    throw new Error("Invalid WhatsApp number");
  }

  const email = String(data.email || "")
    .trim()
    .toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) {
    throw new Error("A valid email address is required");
  }

  const deliveryAddress = String(data.deliveryAddress || "").trim();
  const city = String(data.city || "").trim();
  const state = String(data.state || "").trim();
  const postalCode = String(data.postalCode || "").trim();
  if (!deliveryAddress || deliveryAddress.length > 1000) {
    throw new Error("A complete delivery address is required");
  }
  if (!city || city.length > 100) throw new Error("City is required");
  if (!state || state.length > 100) throw new Error("State is required");
  if (!/^[1-9][0-9]{5}$/.test(postalCode)) {
    throw new Error("Enter a valid PIN code");
  }

  if (data.experienceLevel !== undefined && data.experienceLevel !== null) {
    if (
      typeof data.experienceLevel !== "string" ||
      data.experienceLevel.length > 100
    ) {
      throw new Error("Invalid experience level");
    }
  }

  if (
    data.goals !== undefined &&
    data.goals !== null &&
    !Array.isArray(data.goals)
  ) {
    throw new Error("Goals must be an array");
  }

  const registrationData = {
    webinarId: webinar.id,
    fullName: data.fullName.trim(),
    mobileNumber,
    whatsappNumber,
    email,
    deliveryAddress,
    city,
    state,
    postalCode,
    experienceLevel: data.experienceLevel?.trim() || null,
    goals: data.goals ?? null,
  };

  const existingRegistration = await findActiveRegistrationByWebinarAndWhatsapp(
    webinar.id,
    whatsappNumber,
  );

  if (existingRegistration) {
    if (existingRegistration.status === "CONFIRMED") {
      throw new Error(
        "This WhatsApp number is already registered for this webinar",
      );
    }

    if (existingRegistration.status === "PENDING") {
      const updatedRegistration = await updateRegistration(
        existingRegistration.id,
        registrationData,
      );
      if (isFreeWebinar) {
        const confirmed = await updateRegistration(updatedRegistration.id, {
          status: "CONFIRMED",
        });
        await notifyRegistration(confirmed, webinar);
        return confirmed;
      }

      await notifyRegistration(updatedRegistration, webinar);
      return updatedRegistration;
    }
  }

  if (webinar.seatLimit !== null) {
    const confirmedRegistrations = await countConfirmedRegistrationsByWebinarId(
      webinar.id,
    );

    if (confirmedRegistrations >= webinar.seatLimit) {
      throw new Error("No seats are available for this webinar");
    }
  }

  const registration = await createRegistration(registrationData);

  if (isFreeWebinar) {
    const confirmed = await updateRegistration(registration.id, {
      status: "CONFIRMED",
    });
    await notifyRegistration(confirmed, webinar);
    return confirmed;
  }

  await notifyRegistration(registration, webinar);
  return registration;
}

export async function getRegistrations(filters = {}) {
  return await findRegistrations(filters);
}

export async function getRegistrationById(id) {
  const registration = await findRegistrationById(id);

  if (!registration) {
    throw new Error("Registration not found");
  }

  return registration;
}

export async function getWebinarRegistrations(webinarId, filters = {}) {
  const webinar = await findWebinarById(webinarId);

  if (!webinar) {
    throw new Error("Webinar not found");
  }

  return await findRegistrations({
    ...filters,
    webinarId,
  });
}

export async function updateRegistrationService(id, data) {
  const existingRegistration = await findRegistrationById(id);

  if (!existingRegistration) {
    throw new Error("Registration not found");
  }

  const updateData = {};

  if (data.fullName !== undefined) {
    if (typeof data.fullName !== "string" || !data.fullName.trim()) {
      throw new Error("Full name cannot be empty");
    }

    if (data.fullName.trim().length > 150) {
      throw new Error("Full name cannot exceed 150 characters");
    }

    updateData.fullName = data.fullName.trim();
  }

  if (data.whatsappNumber !== undefined) {
    if (
      typeof data.whatsappNumber !== "string" ||
      !data.whatsappNumber.trim()
    ) {
      throw new Error("WhatsApp number cannot be empty");
    }

    const whatsappNumber = data.whatsappNumber.trim();

    if (whatsappNumber.length > 20) {
      throw new Error("Invalid WhatsApp number");
    }

    if (whatsappNumber !== existingRegistration.whatsappNumber) {
      const duplicateRegistration = await findRegistrationByWebinarAndWhatsapp(
        existingRegistration.webinarId,
        whatsappNumber,
      );

      if (duplicateRegistration) {
        throw new Error(
          "This WhatsApp number is already registered for this webinar",
        );
      }
    }

    updateData.whatsappNumber = whatsappNumber;
  }

  if (data.experienceLevel !== undefined) {
    if (
      data.experienceLevel !== null &&
      typeof data.experienceLevel !== "string"
    ) {
      throw new Error("Invalid experience level");
    }

    if (data.experienceLevel && data.experienceLevel.length > 100) {
      throw new Error("Experience level cannot exceed 100 characters");
    }

    updateData.experienceLevel = data.experienceLevel?.trim() || null;
  }

  if (data.goals !== undefined) {
    if (data.goals !== null && !Array.isArray(data.goals)) {
      throw new Error("Goals must be an array");
    }

    updateData.goals = data.goals;
  }

  if (data.status !== undefined) {
    const allowedStatuses = ["PENDING", "CONFIRMED", "CANCELLED"];

    if (!allowedStatuses.includes(data.status)) {
      throw new Error("Invalid registration status");
    }

    updateData.status = data.status;
  }

  if (Object.keys(updateData).length === 0) {
    throw new Error("No valid fields provided for update");
  }

  return await updateRegistration(id, updateData);
}

export async function deleteRegistrationService(id) {
  const registration = await findRegistrationById(id);

  if (!registration) {
    throw new Error("Registration not found");
  }

  await deleteRegistration(id);

  return {
    success: true,
    message: "Registration deleted successfully",
  };
}
