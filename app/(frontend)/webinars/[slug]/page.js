import { notFound } from "next/navigation";
import { getWebinarBySlug } from "@/services/webinar.service";
import { getWebinarTheme } from "@/constants/webinarThemes";

import HeroSection from "./sections/Hero/HeroSection";
import WhySection from "./sections/why/WhySection";
import StorySection from "./sections/story/StorySection";
import WebinarDifferenceSection from "./sections/difference/WebinarDifferenceSection";
// import TargetAudienceSection from "./sections/targetAudience/TargetAudienceSection";
import CurriculumSection from "./sections/curriculam/CurriculumSection";
import AudienceFitSection from "./sections/audienceFit/AudienceFitSection";
import FounderSection from "./sections/founder/FounderSection";
import FooterCtaSection from "./sections/footerCta/FooterCtaSection";
import FaqSection from "./sections/faq/FaqSection";
import StickyRegisterBar from "@/components/StickyRegisterBar";
import WebinarNavbar from "@/components/WebinarNavbar";

function hasSectionContent(section) {
  return section && Object.keys(section).length > 0;
}

function shouldDisplaySection(sectionKey, section, visibility) {
  return Array.isArray(visibility)
    ? visibility.includes(sectionKey)
    : hasSectionContent(section);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const webinar = await getWebinarBySlug(slug);
    return {
      title: webinar.seoTitle || webinar.title,
      description: webinar.seoDescription || "",
      keywords: webinar.seoKeywords || [],
    };
  } catch {
    return { title: "Webinar Not Found" };
  }
}

export default async function WebinarPage({ params }) {
  const { slug } = await params;

  let webinar;
  try {
    webinar = await getWebinarBySlug(slug);
  } catch {
    notFound();
  }

  if (webinar.status !== "PUBLISHED") notFound();

  const theme = getWebinarTheme(webinar.theme?.toUpperCase());
  const themeVariables = {
    "--webinar-primary": theme.primary,
    "--webinar-secondary": theme.secondary,
    "--webinar-accent": theme.accent,
    "--webinar-background": theme.background,
    "--webinar-surface": theme.surface,
    "--webinar-surface-alt": theme.surfaceAlt,
    "--webinar-text": theme.text,
    "--webinar-muted-text": theme.mutedText,
    "--webinar-border": theme.border,
    "--webinar-image-background": theme.imageBackground,
  };

  // Safely parse content
  let content = webinar.content || {};
  if (typeof content === "string") {
    try {
      content = JSON.parse(content);
    } catch {
      content = {};
    }
  }

  const {
    hero = {},
    why = {},
    story = {},
    webinarDifference = {},
    targetAudience = {},
    curriculum = {},
    audienceFit = {},
    founder = {},
    footerCta = {},
    faq = {},
    visibility,
  } = content;

  const webinarMeta = {
    slug: webinar.slug,
    title: webinar.title,
    price: webinar.price,
    currency: webinar.currency,
    startAt: webinar.startAt,
    durationMinutes: webinar.durationMinutes,
    seatLimit: webinar.seatLimit,
    whatsappCommunityLink: webinar.whatsappCommunityLink,
  };

  return (
    <main
      className="landing-shell min-h-screen overflow-x-hidden bg-[var(--webinar-background)] text-[var(--webinar-text)]"
      style={themeVariables}
    >
      <WebinarNavbar webinar={webinarMeta} themeVariables={themeVariables} />
      {shouldDisplaySection("hero", hero, visibility) && (
        <HeroSection data={hero} webinar={webinarMeta} />
      )}
      {shouldDisplaySection("why", why, visibility) && (
        <WhySection data={why} />
      )}
      {shouldDisplaySection("story", story, visibility) && (
        <StorySection data={story} />
      )}
      {shouldDisplaySection(
        "webinarDifference",
        webinarDifference,
        visibility,
      ) && <WebinarDifferenceSection data={webinarDifference} />}
      {/* {shouldDisplaySection("targetAudience", targetAudience, visibility) && (
        <TargetAudienceSection data={targetAudience} />
      )} */}
      {shouldDisplaySection("curriculum", curriculum, visibility) && (
        <CurriculumSection data={curriculum} />
      )}
      {shouldDisplaySection("audienceFit", audienceFit, visibility) && (
        <AudienceFitSection data={audienceFit} />
      )}
      {shouldDisplaySection("founder", founder, visibility) && (
        <FounderSection data={founder} />
      )}
      {shouldDisplaySection("faq", faq, visibility) && (
        <FaqSection data={faq} />
      )}
      {shouldDisplaySection("footerCta", footerCta, visibility) && (
        <FooterCtaSection
          data={footerCta}
          webinar={webinarMeta}
          themeVariables={themeVariables}
        />
      )}
      <StickyRegisterBar
        slug={webinar.slug}
        price={webinar.price}
        currency={webinar.currency}
        themeVariables={themeVariables}
        whatsappCommunityLink={webinar.whatsappCommunityLink}
        startAt={webinar.startAt}
      />
    </main>
  );
}
