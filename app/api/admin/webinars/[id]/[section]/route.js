import { WEBINAR_SECTIONS } from "@/constants/webinar";

export async function updateWebinarSection(webinarId, section, sectionData) {
  // Validate section
  if (!WEBINAR_SECTIONS.includes(section)) {
    throw new Error(`Invalid webinar section: ${section}`);
  }

  // Find webinar
  const webinar = await findWebinarById(webinarId);

  if (!webinar) {
    throw new Error("Webinar not found");
  }

  const currentContent = webinar.content || {};

  // Update only the requested section
  const updatedContent = {
    ...currentContent,
    [section]: sectionData,
  };

  return await updateWebinar(webinarId, {
    content: updatedContent,
  });
}
