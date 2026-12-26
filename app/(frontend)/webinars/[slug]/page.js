import { notFound } from "next/navigation";
import { getWebinarBySlug } from "@/services/webinar.service";
import { getWebinarTheme } from "@/constants/webinarThemes";

import HeroSection from "./sections/Hero/HeroSection";
import WhySection from "./sections/why/WhySection";
import WhatMakesUsDifferentSection from "./sections/WhatMakesUsDifferentSection";
import FuturePossibilitiesSection from "./sections/FuturePossibilitiesSection";
import TargetAudienceSection from "./sections/targetAudience/TargetAudienceSection";
import LearningMilestonesSection from "./sections/LearningMilestonesSection";
import FounderJourneySection from "./sections/FounderJourneySection";
import FooterCtaSection from "./sections/footerCta/FooterCtaSection";
import HowItWorksSection from "./sections/howItWorks/HowItWorksSection";
import MentorPackageSection from "./sections/MentorPackageSection";
import AboutFormulaSection from "./sections/AboutFormulaSection";
import TestimonialsSection from "./sections/testimonials/TestimonialsSection";
import FreeKitSection from "./sections/FreeKitSection";
import FaqSection from "./sections/faq/FaqSection";
import StickyRegisterBar from "@/components/StickyRegisterBar";
import WebinarNavbar from "@/components/WebinarNavbar";
import FormulaFooter from "@/components/FormulaFooter";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const webinar = await getWebinarBySlug(slug);
    const imageUrl = webinar.image?.imageUrl;
    const title = webinar.seoTitle || webinar.title;
    const description = webinar.seoDescription || "";

    return {
      title,
      description,
      keywords: webinar.seoKeywords || [],
      openGraph: {
        title,
        description,
        ...(imageUrl && { images: [imageUrl] }),
      },
      twitter: {
        card: "summary_large_image",
        ...(imageUrl && { images: [imageUrl] }),
      },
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
    "--webinar-background": theme.surface,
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
    futurePossibilities = {},
    masterclassPackage = {},
    founder = {},
    testimonials = {},
    faq = {},
  } = content;
  const heroWithLegacyAchievements = {
    ...hero,
    achievements: hero.achievements?.length
      ? hero.achievements
      : founder.achievements || [],
  };

  const webinarMeta = {
    slug: webinar.slug,
    title: webinar.title,
    price: webinar.price,
    currency: webinar.currency,
    startAt: webinar.startAt,
    seatLimit: webinar.seatLimit,
  };

  return (
    <main
      className="landing-shell min-h-screen overflow-x-hidden bg-[var(--webinar-background)] text-[var(--webinar-text)]"
      style={themeVariables}
    >
      <WebinarNavbar webinar={webinarMeta} themeVariables={themeVariables} />
      <HeroSection
        data={heroWithLegacyAchievements}
        webinar={webinarMeta}
        themeVariables={themeVariables}
      />
      <WhySection webinar={webinarMeta} themeVariables={themeVariables} />
      <FreeKitSection webinar={webinarMeta} themeVariables={themeVariables} />
      <LearningMilestonesSection />
      <FounderJourneySection />
      <WhatMakesUsDifferentSection />
      <FuturePossibilitiesSection data={futurePossibilities} />
      <TargetAudienceSection />
      <HowItWorksSection
        webinar={webinarMeta}
        themeVariables={themeVariables}
      />
      <MentorPackageSection
        webinar={webinarMeta}
        themeVariables={themeVariables}
        data={masterclassPackage}
      />
      <AboutFormulaSection />

      <TestimonialsSection data={testimonials} />
      <FaqSection data={faq} />
      <FooterCtaSection
        hero={hero}
        webinar={webinarMeta}
        themeVariables={themeVariables}
      />
      <FormulaFooter />
      <StickyRegisterBar
        slug={webinar.slug}
        price={webinar.price}
        currency={webinar.currency}
        themeVariables={themeVariables}
        startAt={webinar.startAt}
      />
    </main>
  );
}
