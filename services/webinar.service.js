import {
  createWebinar,
  deleteWebinar,
  findAllWebinars,
  findWebinarById,
  findWebinarBySlug,
  updateWebinar,
} from "@/repositories/webinar.repository";

import { WEBINAR_SECTIONS, WEBINAR_STATUSES } from "@/constants/webinar";

import { removeMedia } from "@/services/media.service";

export async function createWebinarService(data, createdBy) {
  if (!data.title) {
    throw new Error("Webinar title is required");
  }

  if (!data.slug) {
    throw new Error("Webinar slug is required");
  }

  if (!data.startAt) {
    throw new Error("Webinar start date is required");
  }

  if (!data.durationMinutes) {
    throw new Error("Webinar duration is required");
  }

  const existingWebinar = await findWebinarBySlug(data.slug);

  if (existingWebinar) {
    throw new Error("Webinar slug already exists");
  }

  const webinarData = {
    ...data,
    createdBy,
  };

  return await createWebinar(webinarData);
}

export async function getAllWebinars() {
  return await findAllWebinars();
}

export async function getWebinarById(id) {
  const webinar = await findWebinarById(id);

  if (!webinar) {
    throw new Error("Webinar not found");
  }

  return webinar;
}

export async function getWebinarBySlug(slug) {
  const webinar = await findWebinarBySlug(slug);

  if (!webinar) {
    throw new Error("Webinar not found");
  }

  return webinar;
}

export async function updateWebinarService(id, data) {
  const existingWebinar = await findWebinarById(id);

  if (!existingWebinar) {
    throw new Error("Webinar not found");
  }

  if (data.slug && data.slug !== existingWebinar.slug) {
    const slugExists = await findWebinarBySlug(data.slug);

    if (slugExists) {
      throw new Error("Webinar slug already exists");
    }
  }

  return await updateWebinar(id, data);
}

export async function removeWebinar(id) {
  const webinar = await findWebinarById(id);

  if (!webinar) {
    throw new Error("Webinar not found");
  }

  if (webinar.image?.storageKey) {
    await removeMedia(webinar.image.storageKey, "image/webp");
  }

  await deleteWebinar(id);

  return {
    success: true,
    message: "Webinar deleted successfully",
  };
}

export async function updateWebinarSection(webinarId, section, sectionData) {
  if (!WEBINAR_SECTIONS.includes(section)) {
    throw new Error(`Invalid webinar section: ${section}`);
  }

  const webinar = await findWebinarById(webinarId);

  if (!webinar) {
    throw new Error("Webinar not found");
  }

  const currentContent = webinar.content || {};

  const updatedContent = {
    ...currentContent,
    [section]: sectionData,
  };

  return await updateWebinar(webinarId, {
    content: updatedContent,
  });
}

export async function updateWebinarStatus(id, status) {
  if (!WEBINAR_STATUSES.includes(status)) {
    throw new Error("Invalid webinar status");
  }

  const webinar = await findWebinarById(id);

  if (!webinar) {
    throw new Error("Webinar not found");
  }

  return await updateWebinar(id, {
    status,
  });
}
