import HomeNavbar from "@/components/HomeNavbar";
import HomeHero from "./home/HomeHero";
import ProofStrip from "./home/ProofStrip";
import WorkshopsSection from "./home/WorkshopsSection";
import HomeFounderSection from "./home/HomeFounderSection";
import BookSection from "./home/BookSection";
import VideosSection from "./home/VideosSection";
import HomeFaqSection from "./home/HomeFaqSection";
import HomeCtaSection from "./home/HomeCtaSection";
import FormulaFooter from "@/components/FormulaFooter";
import HomeStickyBar from "./home/HomeStickyBar";
import { findAllWebinars } from "@/repositories/webinar.repository";

export const metadata = {
  title: "Formula by Umaira | Learn, grow, and create",
  description:
    "Explore practical courses and masterclasses from Formula by Umaira.",
};

async function getWebinars() {
  try {
    const [r1, r2] = await Promise.all([
      findAllWebinars({ status: "PUBLISHED", limit: 1 }),
      findAllWebinars({ status: "COMPLETED", limit: 2 }),
    ]);
    return [...r1.data, ...r2.data].slice(0, 3);
  } catch {
    return [];
  }
}

export default async function Home() {
  const webinars = await getWebinars();
  const upcoming =
    webinars.find((w) => new Date(w.startAt) > new Date()) ?? null;

  return (
    <main className="min-h-screen bg-white">
      <HomeNavbar />
      <HomeHero />
      <ProofStrip />
      <WorkshopsSection webinars={webinars} />
      <HomeFounderSection />
      <BookSection />
      <HomeFaqSection />
      <HomeCtaSection upcoming={upcoming} />
      <VideosSection />
      <FormulaFooter />
      {/* <HomeStickyBar /> */}
    </main>
  );
}
