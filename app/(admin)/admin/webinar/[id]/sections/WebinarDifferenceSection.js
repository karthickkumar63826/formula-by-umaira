"use client";
import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { Field } from "./HeroSection";
import { ArrayField } from "./WhySection";

const DEFAULT = {
  headline: "",
  paragraphs: [""],
  headlineText: "",
  benefits: [{ title: "", description: "" }],
};

export default function WebinarDifferenceSection({ data, onSave, saving }) {
  const [form, setForm] = useState(init(data));

  useEffect(() => { setForm(init(data)); }, [JSON.stringify(data)]);

  function init(d) {
    return {
      ...DEFAULT, ...d,
      paragraphs: d?.paragraphs?.length ? d.paragraphs : [""],
      benefits: d?.benefits?.length ? d.benefits : [{ title: "", description: "" }],
    };
  }

  function setArr(i, v) { setForm((p) => { const arr = [...p.paragraphs]; arr[i] = v; return { ...p, paragraphs: arr }; }); }
  function setBenefit(i, field, val) { setForm((p) => { const benefits = [...p.benefits]; benefits[i] = { ...benefits[i], [field]: val }; return { ...p, benefits }; }); }

  return (
    <SectionWrapper title="Webinar Difference" onSave={() => onSave(form)} saving={saving}>
      <Field label="Headline" value={form.headline} onChange={(v) => setForm((p) => ({ ...p, headline: v }))} />

      <ArrayField label="Paragraphs" items={form.paragraphs} textarea
        onChange={(i, v) => setArr(i, v)}
        onAdd={() => setForm((p) => ({ ...p, paragraphs: [...p.paragraphs, ""] }))}
        onRemove={(i) => setForm((p) => ({ ...p, paragraphs: p.paragraphs.filter((_, idx) => idx !== i) }))}
      />

      <Field label="Benefits Headline Text" value={form.headlineText} onChange={(v) => setForm((p) => ({ ...p, headlineText: v }))} />

      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">Benefits</p>
        <button type="button" onClick={() => setForm((p) => ({ ...p, benefits: [...p.benefits, { title: "", description: "" }] }))} className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 border border-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-600 hover:bg-indigo-100 transition">
          <Plus className="w-3 h-3" /> Add
        </button>
      </div>

      {form.benefits.map((item, i) => (
        <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3 relative">
          {form.benefits.length > 1 && (
            <button type="button" onClick={() => setForm((p) => ({ ...p, benefits: p.benefits.filter((_, idx) => idx !== i) }))} className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 transition">
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <Field label="Title" value={item.title} onChange={(v) => setBenefit(i, "title", v)} />
          <Field label="Description" textarea value={item.description} onChange={(v) => setBenefit(i, "description", v)} />
        </div>
      ))}
    </SectionWrapper>
  );
}
