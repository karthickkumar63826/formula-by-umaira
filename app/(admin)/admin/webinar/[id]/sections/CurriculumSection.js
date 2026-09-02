"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { Field } from "./HeroSection";
import { ArrayField } from "./WhySection";

const DEFAULT = { headline: "", modules: [{ title: "", lessons: [""] }] };

export default function CurriculumSection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    modules: data?.modules?.length ? data.modules.map((m) => ({ title: m.title || "", lessons: m.lessons?.length ? m.lessons : [""] })) : [{ title: "", lessons: [""] }],
  });

  function setModuleTitle(i, val) {
    setForm((p) => { const modules = [...p.modules]; modules[i] = { ...modules[i], title: val }; return { ...p, modules }; });
  }
  function setLesson(mi, li, val) {
    setForm((p) => { const modules = [...p.modules]; const lessons = [...modules[mi].lessons]; lessons[li] = val; modules[mi] = { ...modules[mi], lessons }; return { ...p, modules }; });
  }
  function addLesson(mi) {
    setForm((p) => { const modules = [...p.modules]; modules[mi] = { ...modules[mi], lessons: [...modules[mi].lessons, ""] }; return { ...p, modules }; });
  }
  function removeLesson(mi, li) {
    setForm((p) => { const modules = [...p.modules]; modules[mi] = { ...modules[mi], lessons: modules[mi].lessons.filter((_, i) => i !== li) }; return { ...p, modules }; });
  }

  return (
    <SectionWrapper title="Curriculum" onSave={() => onSave(form)} saving={saving}>
      <Field label="Headline" value={form.headline} onChange={(v) => setForm((p) => ({ ...p, headline: v }))} />

      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-gray-700">Modules</p>
        <button type="button" onClick={() => setForm((p) => ({ ...p, modules: [...p.modules, { title: "", lessons: [""] }] }))} className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-black transition">
          <Plus className="w-3.5 h-3.5" /> Add Module
        </button>
      </div>

      {form.modules.map((mod, mi) => (
        <div key={mi} className="border border-gray-200 rounded-xl p-4 space-y-3 relative">
          {form.modules.length > 1 && (
            <button type="button" onClick={() => setForm((p) => ({ ...p, modules: p.modules.filter((_, i) => i !== mi) }))} className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-500 transition">
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <Field label={`Module ${mi + 1} Title`} value={mod.title} onChange={(v) => setModuleTitle(mi, v)} />
          <ArrayField label="Lessons" items={mod.lessons} onChange={(li, v) => setLesson(mi, li, v)} onAdd={() => addLesson(mi)} onRemove={(li) => removeLesson(mi, li)} />
        </div>
      ))}
    </SectionWrapper>
  );
}
