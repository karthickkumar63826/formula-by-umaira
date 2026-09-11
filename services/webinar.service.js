import {
  createWebinar,
  deleteWebinar,
  findAllWebinars,
  findWebinarById,
  findWebinarBySlug,
  updateWebinar,
} from "@/repositories/webinar.repository";

import { WEBINAR_SECTIONS, WEBINAR_STATUSES } from "@/constants/webinar";
import {
  WEBINAR_THEME_NAMES,
  DEFAULT_WEBINAR_THEME,
} from "@/constants/webinarThemes";

import { removeMedia } from "@/services/media.service";

export async function createWebinarService(data, createdBy) {
  if (!data.title?.trim()) {
    throw new Error("Webinar title is required");
  }

  if (!data.slug?.trim()) {
    throw new Error("Webinar slug is required");
  }

  if (!data.startAt) {
    throw new Error("Webinar start date is required");
  }

  if (
    !data.durationMinutes ||
    !Number.isInteger(Number(data.durationMinutes)) ||
    Number(data.durationMinutes) <= 0
  ) {
    throw new Error("Duration must be a positive number");
  }

  const startAt = new Date(data.startAt);

  if (Number.isNaN(startAt.getTime())) {
    throw new Error("Invalid webinar start date");
  }

  if (data.title.trim().length > 200) {
    throw new Error("Title cannot exceed 200 characters");
  }

  const slug = data.slug.trim().toLowerCase();

  if (slug.length > 200) {
    throw new Error("Slug cannot exceed 200 characters");
  }

  const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

  if (!slugPattern.test(slug)) {
    throw new Error(
      "Slug can contain only lowercase letters, numbers, and hyphens",
    );
  }

  if (data.seoTitle && data.seoTitle.length > 255) {
    throw new Error("SEO title cannot exceed 255 characters");
  }

  if (data.seoDescription && data.seoDescription.length > 500) {
    throw new Error("SEO description cannot exceed 500 characters");
  }

  if (data.seoKeywords && !Array.isArray(data.seoKeywords)) {
    throw new Error("SEO keywords must be an array");
  }

  if (
    data.price !== undefined &&
    (Number.isNaN(Number(data.price)) || Number(data.price) < 0)
  ) {
    throw new Error("Price must be a valid positive number");
  }

  if (data.currency && data.currency.length !== 3) {
    throw new Error("Currency must be a 3-letter code");
  }

  if (
    data.seatLimit !== undefined &&
    data.seatLimit !== null &&
    (!Number.isInteger(Number(data.seatLimit)) || Number(data.seatLimit) <= 0)
  ) {
    throw new Error("Seat limit must be a positive integer");
  }

  if (data.status && !WEBINAR_STATUSES.includes(data.status)) {
    throw new Error("Invalid webinar status");
  }

  if (data.whatsappCommunityLink && data.whatsappCommunityLink.length > 1000) {
    throw new Error("WhatsApp community link cannot exceed 1000 characters");
  }

  const theme = data.theme
    ? String(data.theme).toUpperCase()
    : DEFAULT_WEBINAR_THEME;

  if (!WEBINAR_THEME_NAMES.includes(theme)) {
    throw new Error("Invalid webinar theme");
  }

  const existingWebinar = await findWebinarBySlug(slug);

  if (existingWebinar) {
    throw new Error("Webinar slug already exists");
  }

  const webinarData = {
    ...data,

    title: data.title.trim(),

    slug,

    startAt,

    durationMinutes: Number(data.durationMinutes),

    price: data.price !== undefined ? String(data.price) : "0.00",

    seatLimit:
      data.seatLimit !== undefined && data.seatLimit !== null
        ? Number(data.seatLimit)
        : null,

    theme,

    createdBy,
  };

  return await createWebinar(webinarData);
}

export async function getAllWebinars(filters = {}) {
  return await findAllWebinars(filters);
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

  const updateData = {};

  if (data.title !== undefined) {
    if (!data.title?.trim()) {
      throw new Error("Webinar title cannot be empty");
    }

    if (data.title.trim().length > 200) {
      throw new Error("Title cannot exceed 200 characters");
    }

    updateData.title = data.title.trim();
  }

  if (data.slug !== undefined) {
    const slug = data.slug.trim().toLowerCase();

    if (!slug) {
      throw new Error("Webinar slug cannot be empty");
    }

    if (slug.length > 200) {
      throw new Error("Slug cannot exceed 200 characters");
    }

    const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

    if (!slugPattern.test(slug)) {
      throw new Error(
        "Slug can contain only lowercase letters, numbers, and hyphens",
      );
    }

    if (slug !== existingWebinar.slug) {
      const slugExists = await findWebinarBySlug(slug);

      if (slugExists) {
        throw new Error("Webinar slug already exists");
      }
    }

    updateData.slug = slug;
  }

  if (data.seoTitle !== undefined) {
    if (data.seoTitle && data.seoTitle.length > 255) {
      throw new Error("SEO title cannot exceed 255 characters");
    }

    updateData.seoTitle = data.seoTitle;
  }

  if (data.seoDescription !== undefined) {
    if (data.seoDescription && data.seoDescription.length > 500) {
      throw new Error("SEO description cannot exceed 500 characters");
    }

    updateData.seoDescription = data.seoDescription;
  }

  if (data.seoKeywords !== undefined) {
    if (data.seoKeywords !== null && !Array.isArray(data.seoKeywords)) {
      throw new Error("SEO keywords must be an array");
    }

    updateData.seoKeywords = data.seoKeywords;
  }

  if (data.status !== undefined) {
    if (data.status && !WEBINAR_STATUSES.includes(data.status)) {
      throw new Error("Invalid webinar status");
    }

    updateData.status = data.status;
  }

  if (data.image !== undefined) {
    updateData.image = data.image;
  }

  if (data.price !== undefined) {
    if (Number.isNaN(Number(data.price)) || Number(data.price) < 0) {
      throw new Error("Price must be a valid non-negative number");
    }

    updateData.price = String(data.price);
  }

  if (data.currency !== undefined) {
    if (typeof data.currency !== "string" || data.currency.length !== 3) {
      throw new Error("Currency must be a 3-letter code");
    }

    updateData.currency = data.currency.toUpperCase();
  }

  if (data.seatLimit !== undefined) {
    if (
      data.seatLimit !== null &&
      (!Number.isInteger(Number(data.seatLimit)) || Number(data.seatLimit) <= 0)
    ) {
      throw new Error("Seat limit must be a positive integer");
    }

    updateData.seatLimit =
      data.seatLimit === null ? null : Number(data.seatLimit);
  }

  if (data.startAt !== undefined) {
    const startAt = new Date(data.startAt);

    if (Number.isNaN(startAt.getTime())) {
      throw new Error("Invalid webinar start date");
    }

    updateData.startAt = startAt;
  }

  if (data.durationMinutes !== undefined) {
    if (
      !Number.isInteger(Number(data.durationMinutes)) ||
      Number(data.durationMinutes) <= 0
    ) {
      throw new Error("Duration must be a positive integer");
    }

    updateData.durationMinutes = Number(data.durationMinutes);
  }

  if (data.timezone !== undefined) {
    if (typeof data.timezone !== "string" || !data.timezone.trim()) {
      throw new Error("Invalid timezone");
    }

    if (data.timezone.length > 50) {
      throw new Error("Timezone cannot exceed 50 characters");
    }

    updateData.timezone = data.timezone;
  }

  if (data.whatsappCommunityLink !== undefined) {
    if (
      data.whatsappCommunityLink &&
      data.whatsappCommunityLink.length > 1000
    ) {
      throw new Error("WhatsApp community link cannot exceed 1000 characters");
    }

    updateData.whatsappCommunityLink = data.whatsappCommunityLink;
  }

  if (data.theme !== undefined) {
    if (typeof data.theme !== "string") {
      throw new Error("Invalid webinar theme");
    }

    const theme = data.theme.toUpperCase();

    if (!WEBINAR_THEME_NAMES.includes(theme)) {
      throw new Error("Invalid webinar theme");
    }

    updateData.theme = theme;
  }

  if (Object.keys(updateData).length === 0) {
    throw new Error("No valid fields provided for update");
  }

  return await updateWebinar(id, updateData);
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
  if (section !== "visibility" && !WEBINAR_SECTIONS.includes(section)) {
    throw new Error(`Invalid webinar section: ${section}`);
  }

  const webinar = await findWebinarById(webinarId);

  if (!webinar) {
    throw new Error("Webinar not found");
  }

  let currentContent = webinar.content || {};

  if (typeof currentContent === "string") {
    try {
      currentContent = JSON.parse(currentContent);
    } catch {
      currentContent = {};
    }
  }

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
