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

  if (!data.whatsappNumber?.trim()) {
    throw new Error("WhatsApp number is required");
  }

  const whatsappNumber = data.whatsappNumber.trim();

  if (whatsappNumber.length > 20) {
    throw new Error("Invalid WhatsApp number");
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
      if (isFreeWebinar) {
        return await updateRegistration(existingRegistration.id, {
          status: "CONFIRMED",
        });
      }

      return existingRegistration;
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

  const registrationData = {
    webinarId: webinar.id,

    fullName: data.fullName.trim(),

    whatsappNumber,

    experienceLevel: data.experienceLevel?.trim() || null,

    goals: data.goals ?? null,
  };

  const registration = await createRegistration(registrationData);

  if (isFreeWebinar) {
    return await updateRegistration(registration.id, {
      status: "CONFIRMED",
    });
  }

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
