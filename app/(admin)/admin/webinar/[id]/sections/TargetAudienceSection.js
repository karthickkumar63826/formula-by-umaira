"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { Field } from "./HeroSection";
import { ArrayField } from "./WhySection";

const DEFAULT = { headline: "", intro: "", items: [{ title: "", description: "" }] };

export default function TargetAudienceSection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    items: data?.items?.length ? data.items : [{ title: "", description: "" }],
  });

  function setItem(i, field, val) {
    setForm((p) => { const items = [...p.items]; items[i] = { ...items[i], [field]: val }; return { ...p, items }; });
  }

  return (
    <SectionWrapper title="Target Audience" onSave={() => onSave(form)} saving={saving}>
      <Field label="Headline" value={form.headline} onChange={(v) => setForm((p) => ({ ...p, headline: v }))} />
      <Field label="Intro" textarea value={form.intro} onChange={(v) => setForm((p) => ({ ...p, intro: v }))} />

      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-gray-700">Audience Items</p>
        <button type="button" onClick={() => setForm((p) => ({ ...p, items: [...p.items, { title: "", description: "" }] }))} className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-black transition">
          <Plus className="w-3.5 h-3.5" /> Add
        </button>
      </div>

      {form.items.map((item, i) => (
        <div key={i} className="border border-gray-200 rounded-xl p-4 space-y-3 relative">
          {form.items.length > 1 && (
            <button type="button" onClick={() => setForm((p) => ({ ...p, items: p.items.filter((_, idx) => idx !== i) }))} className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-500 transition">
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <Field label="Title" value={item.title} onChange={(v) => setItem(i, "title", v)} />
          <Field label="Description" textarea value={item.description} onChange={(v) => setItem(i, "description", v)} />
        </div>
      ))}
    </SectionWrapper>
  );
}
