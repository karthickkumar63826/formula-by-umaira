"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { toast } from "react-toastify";

import HeroSection from "./sections/HeroSection";
import WhySection from "./sections/WhySection";
import StorySection from "./sections/StorySection";
import WebinarDifferenceSection from "./sections/WebinarDifferenceSection";
import TargetAudienceSection from "./sections/TargetAudienceSection";
import CurriculumSection from "./sections/CurriculumSection";
import AudienceFitSection from "./sections/AudienceFitSection";
import FounderSection from "./sections/FounderSection";
import ScarcitySection from "./sections/ScarcitySection";
import PostRegistrationSection from "./sections/PostRegistrationSection";
import FooterCtaSection from "./sections/FooterCtaSection";
import FaqSection from "./sections/FaqSection";

const SECTIONS = [
  { key: "hero", label: "Hero" },
  { key: "why", label: "Why" },
  { key: "story", label: "Story" },
  { key: "webinarDifference", label: "Webinar Difference" },
  { key: "targetAudience", label: "Target Audience" },
  { key: "curriculum", label: "Curriculum" },
  { key: "audienceFit", label: "Audience Fit" },
  { key: "founder", label: "Founder" },
  // { key: "scarcity", label: "Scarcity" },
  // { key: "postRegistration", label: "Post Registration" },
  { key: "footerCta", label: "Footer CTA" },
  { key: "faq", label: "FAQ" },
];

const SECTION_COMPONENTS = {
  hero: HeroSection,
  why: WhySection,
  story: StorySection,
  webinarDifference: WebinarDifferenceSection,
  targetAudience: TargetAudienceSection,
  curriculum: CurriculumSection,
  audienceFit: AudienceFitSection,
  founder: FounderSection,
  // scarcity: ScarcitySection,
  // postRegistration: PostRegistrationSection,
  footerCta: FooterCtaSection,
  faq: FaqSection,
};

export default function WebinarDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const [webinar, setWebinar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");
  const [saving, setSaving] = useState(false);
  const [sectionContent, setSectionContent] = useState({});

  useEffect(() => {
    fetchWebinar();
  }, [id]);

  async function fetchWebinar() {
    try {
      setLoading(true);
      const res = await fetch(`/api/admin/webinars/${id}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch webinar");
      const webinarData = data.data;
      // Safely parse content if it came back as a string (double-serialized)
      if (typeof webinarData.content === "string") {
        try { webinarData.content = JSON.parse(webinarData.content); } catch { webinarData.content = {}; }
      }
      setWebinar(webinarData);
      setSectionContent(webinarData.content || {});
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveSection(sectionKey, sectionData) {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/webinars/${id}/${sectionKey}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sectionData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to save section");

      const updatedContent = data.data?.content ?? {};
      setSectionContent((prev) => ({ ...prev, [sectionKey]: updatedContent[sectionKey] ?? sectionData }));
      setWebinar((prev) => ({ ...prev, content: updatedContent }));
      toast.success(`${sectionKey} section saved!`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  const content = sectionContent;
  const ActiveComponent = SECTION_COMPONENTS[activeSection];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-50">

      {/* TOP BAR — fixed, never scrolls */}
      <header className="shrink-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center gap-4 z-10">
        <button onClick={() => router.back()} className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition">
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="h-5 w-px bg-gray-200" />
        <div>
          <p className="text-sm font-bold text-gray-900 line-clamp-1">{webinar?.title}</p>
          <p className="text-xs text-gray-400">Content Management</p>
        </div>
      </header>

      {/* BODY — fills remaining height, never overflows */}
      <div className="flex flex-1 overflow-hidden">

        {/* SIDEBAR — fixed height, only sidebar scrolls */}
        <aside className="w-60 shrink-0 bg-white border-r border-gray-200 flex flex-col overflow-hidden">
          <div className="px-3 py-3 border-b border-gray-100">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Sections</p>
          </div>
          <nav className="flex-1 overflow-y-auto p-2 space-y-0.5">
            {SECTIONS.map(({ key, label }) => {
              const filled = !!content[key] && Object.keys(content[key]).length > 0;
              return (
                <button
                  key={key}
                  onClick={() => setActiveSection(key)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition text-left ${
                    activeSection === key
                      ? "bg-black text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <span>{label}</span>
                  {filled && (
                    <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${activeSection === key ? "text-white/70" : "text-green-500"}`} />
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* CONTENT AREA — only this scrolls */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-3xl mx-auto p-6 pb-10">
            {ActiveComponent && (
              <ActiveComponent
                key={activeSection}
                data={sectionContent[activeSection] || {}}
                onSave={(data) => handleSaveSection(activeSection, data)}
                saving={saving}
              />
            )}
          </div>
        </main>

      </div>
    </div>
  );
}
