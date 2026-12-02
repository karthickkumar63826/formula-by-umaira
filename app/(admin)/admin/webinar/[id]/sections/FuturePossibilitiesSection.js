"use client";

import { useEffect, useState } from "react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";

const DEFAULT = {
  headline: "One Serum Today. Bigger Possibilities Tomorrow.",
  items: [
    { title: "Make Your Own Serum", description: "Learn to prepare the serum independently instead of always buying ready-made products." },
    { title: "Understand What's Inside Your Skincare", description: "Get to know cosmetic ingredients and how they work together." },
    { title: "Become More Independent", description: "Build the confidence to formulate without always depending on someone else." },
    { title: "Discover a New Skill", description: "Explore your interest in cosmetic science and product creation." },
    { title: "Take the First Step Towards Your Own Brand", description: "Dreaming of starting a skincare brand someday? Begin by learning how products are made." },
    { title: "Keep Creating", description: "Build a foundation for learning more cosmetic formulations in the future." },
  ],
  closing: "Your first serum could be the beginning of something much bigger.",
};

function init(data) {
  return {
    ...DEFAULT,
    ...data,
    items: Array.isArray(data?.items) && data.items.length
      ? data.items.map((item) => ({ title: "", description: "", ...item }))
      : DEFAULT.items,
  };
}

export default function FuturePossibilitiesSection({ data, onSave, saving }) {
  const [form, setForm] = useState(() => init(data));

  useEffect(() => {
    setForm(init(data));
  }, [JSON.stringify(data)]);

  function updateItem(index, field, value) {
    setForm((current) => ({
      ...current,
      items: current.items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));
  }

  function addItem() {
    setForm((current) => ({
      ...current,
      items: [...current.items, { title: "", description: "" }],
    }));
  }

  function removeItem(index) {
    setForm((current) => ({
      ...current,
      items: current.items.filter((_, itemIndex) => itemIndex !== index),
    }));
  }

  return (
    <SectionWrapper title="Future Possibilities" onSave={() => onSave(form)} saving={saving}>
      <Field
        label="Section headline"
        value={form.headline}
        onChange={(value) => setForm((current) => ({ ...current, headline: value }))}
      />

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-700">Possibilities</p>
          <button type="button" onClick={addItem} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
            Add item
          </button>
        </div>
        {form.items.map((item, index) => (
          <div key={index} className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Item {index + 1}</p>
              <button type="button" onClick={() => removeItem(index)} className="text-xs font-semibold text-rose-600 hover:text-rose-700">Remove</button>
            </div>
            <Field label="Title" value={item.title} onChange={(value) => updateItem(index, "title", value)} />
            <Field label="Description" textarea value={item.description} onChange={(value) => updateItem(index, "description", value)} />
          </div>
        ))}
      </div>

      <Field
        label="Closing message"
        value={form.closing}
        onChange={(value) => setForm((current) => ({ ...current, closing: value }))}
      />
    </SectionWrapper>
  );
}
