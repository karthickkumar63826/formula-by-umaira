"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, LayoutTemplate } from "lucide-react";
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
  // { key: "targetAudience", label: "Target Audience" },
  { key: "curriculum", label: "Curriculum" },
  // { key: "audienceFit", label: "Audience Fit" },
  { key: "founder", label: "Founder" },
  // { key: "scarcity", label: "Scarcity" },
  // { key: "postRegistration", label: "Post Registration" },
  { key: "faq", label: "FAQ" },
  { key: "footerCta", label: "Footer CTA" },
];

const SECTION_COMPONENTS = {
  hero: HeroSection,
  why: WhySection,
  story: StorySection,
  webinarDifference: WebinarDifferenceSection,
  // targetAudience: TargetAudienceSection,
  curriculum: CurriculumSection,
  // audienceFit: AudienceFitSection,
  founder: FounderSection,
  // scarcity: ScarcitySection,
  // postRegistration: PostRegistrationSection,
  faq: FaqSection,
  footerCta: FooterCtaSection,
};

export default function WebinarDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const [webinar, setWebinar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");
  const [saving, setSaving] = useState(false);
  const [sectionContent, setSectionContent] = useState({});
  const [visibleSections, setVisibleSections] = useState([]);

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
      if (typeof webinarData.content === "string") {
        try {
          webinarData.content = JSON.parse(webinarData.content);
        } catch {
          webinarData.content = {};
        }
      }
      setWebinar(webinarData);
      setSectionContent(webinarData.content || {});
      const configuredVisibility = webinarData.content?.visibility;
      setVisibleSections(
        Array.isArray(configuredVisibility)
          ? configuredVisibility
          : SECTIONS.filter(
              ({ key }) =>
                webinarData.content?.[key] &&
                Object.keys(webinarData.content[key]).length > 0,
            ).map(({ key }) => key),
      );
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
      setSectionContent((prev) => ({
        ...prev,
        [sectionKey]: updatedContent[sectionKey] ?? sectionData,
      }));
      setWebinar((prev) => ({ ...prev, content: updatedContent }));
      toast.success(`${sectionKey} section saved!`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleVisibilityChange(sectionKey, checked) {
    const nextVisibleSections = checked
      ? [...new Set([...visibleSections, sectionKey])]
      : visibleSections.filter((key) => key !== sectionKey);

    setVisibleSections(nextVisibleSections);
    await handleSaveSection("visibility", nextVisibleSections);
  }

  const filledCount = visibleSections.length;

  const ActiveComponent = SECTION_COMPONENTS[activeSection];
  const activeLabel = SECTIONS.find((s) => s.key === activeSection)?.label;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f4f6fb] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-9 h-9 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" />
          <p className="text-sm text-slate-500 font-medium">
            Loading webinar...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-4rem)] bg-[#f4f6fb] pt-4">
      <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,31,75,0.06)] sm:rounded-3xl">
        {/* EDITOR HEADER */}
        <header className="z-10 flex shrink-0 items-center gap-0 border-b border-slate-100 bg-white px-4 py-0 sm:px-6">
          {/* Left: back + title */}
          <div className="flex items-center gap-4 flex-1 py-4">
            <button
              onClick={() => router.back()}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-950 transition hover:bg-blue-100"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5">
              <div className="h-4 w-px bg-slate-200" />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">
                  {webinar?.title}
                </p>
                <p className="hidden text-xs text-slate-400 sm:block">
                  Webinar content editor
                </p>
              </div>
            </div>
          </div>

          {/* Right: progress pill */}
          <div className="flex items-center gap-3 py-4">
            <div className="hidden sm:flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5">
              <LayoutTemplate className="h-3.5 w-3.5 text-blue-700" />
              <span className="text-xs font-semibold text-slate-600">
                {filledCount} / {SECTIONS.length} sections
              </span>
            </div>
            <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-slate-100 sm:block">
              <div
                className="h-full rounded-full bg-amber-400 transition-all duration-500"
                style={{ width: `${(filledCount / SECTIONS.length) * 100}%` }}
              />
            </div>
          </div>
        </header>

        {/* BODY */}
        <div className="flex flex-1 overflow-hidden">
          {/* SECTION NAVIGATION */}
          <aside className="flex w-14 shrink-0 flex-col overflow-hidden border-r border-slate-100 bg-white shadow-sm sm:w-56">
            <div className="border-b border-slate-100 bg-slate-50 px-2 py-3 sm:px-4">
              <p className="hidden text-[10px] font-bold uppercase tracking-widest text-slate-400 sm:block">
                Page Sections
              </p>
            </div>
            <nav className="flex-1 space-y-0.5 overflow-y-auto p-1 sm:p-2">
              {SECTIONS.map(({ key, label }, index) => {
                const visible = visibleSections.includes(key);
                const isActive = activeSection === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveSection(key)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-2 py-2.5 text-left text-sm font-medium transition sm:px-3 ${
                      isActive
                        ? "bg-blue-950 text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ${
                        isActive
                          ? "bg-white/15 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span className="hidden flex-1 truncate sm:block">
                      {label}
                    </span>
                    <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
                      <input
                        type="checkbox"
                        checked={visible}
                        onChange={(event) =>
                          handleVisibilityChange(key, event.target.checked)
                        }
                        onClick={(event) => event.stopPropagation()}
                        aria-label={`Display ${label} section`}
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                      />
                      <CheckCircle2
                        className={`h-4 w-4 transition-colors ${
                          visible
                            ? "text-emerald-500"
                            : isActive
                              ? "text-white/40"
                              : "text-slate-300"
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* CONTENT AREA */}
          <main className="flex-1 overflow-y-auto bg-[#f4f6fb]">
            <div className="mx-auto max-w-3xl p-4 pb-10 sm:p-6 sm:pb-12">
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
    </div>
  );
}
