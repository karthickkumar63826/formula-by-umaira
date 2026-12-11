"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, LayoutTemplate } from "lucide-react";
import { toast } from "react-toastify";

import HeroSection from "./sections/HeroSection";
import FaqSection from "./sections/FaqSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import FuturePossibilitiesSection from "./sections/FuturePossibilitiesSection";
import MasterclassPackageSection from "./sections/MasterclassPackageSection";

const SECTIONS = [
  { key: "hero", label: "Course hero" },
  { key: "futurePossibilities", label: "Future possibilities" },
  { key: "masterclassPackage", label: "Masterclass package" },
  { key: "testimonials", label: "Student experiences" },
  { key: "faq", label: "Frequently asked questions" },
];

const SECTION_COMPONENTS = {
  hero: HeroSection,
  futurePossibilities: FuturePossibilitiesSection,
  masterclassPackage: MasterclassPackageSection,
  testimonials: TestimonialsSection,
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
      if (typeof webinarData.content === "string") {
        try {
          webinarData.content = JSON.parse(webinarData.content);
        } catch {
          webinarData.content = {};
        }
      }
      setWebinar(webinarData);
      const content = webinarData.content || {};
      setSectionContent({
        ...content,
        hero: {
          ...(content.hero || {}),
          achievements: content.hero?.achievements?.length
            ? content.hero.achievements
            : content.founder?.achievements || [],
        },
      });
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
      setWebinar((prev) => ({
        ...prev,
        ...data.data,
        content: updatedContent,
      }));
      toast.success(`${sectionKey} section saved!`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  const filledCount = SECTIONS.filter(
    ({ key }) =>
      sectionContent[key] && Object.keys(sectionContent[key]).length > 0,
  ).length;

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
    <div className="h-[calc(100vh-4rem)] pt-4">
      <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,31,75,0.06)] sm:rounded-3xl">
        {/* EDITOR HEADER */}
        <header className="z-10 flex shrink-0 items-center gap-0 border-b border-slate-100 bg-white px-4 py-0 sm:px-6">
          {/* Left: back + title */}
          <div className="flex items-center gap-4 flex-1 py-4">
            <button
              onClick={() => router.back()}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e6e0d4] bg-blue-950 text-white transition hover:bg-[#e8dfc8]"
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
                const hasContent =
                  sectionContent[key] &&
                  Object.keys(sectionContent[key]).length > 0;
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
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* CONTENT AREA */}
          <main className="flex-1 overflow-y-auto bg-slate-50">
            <div className="mx-auto max-w-3xl p-4 pb-10 sm:p-6 sm:pb-12">
              {ActiveComponent && (
                <ActiveComponent
                  key={`${id}-${activeSection}`}
                  data={sectionContent[activeSection] || {}}
                  webinar={webinar}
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
