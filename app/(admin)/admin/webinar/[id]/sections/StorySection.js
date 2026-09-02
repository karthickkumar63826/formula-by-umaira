"use client";
import { useState } from "react";
import SectionWrapper from "./SectionWrapper";
import { Field } from "./HeroSection";
import { ArrayField } from "./WhySection";

const DEFAULT = {
  headline: "",
  paragraphs: [""],
  image: { imageUrl: "", storageKey: "" },
};

export default function StorySection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    paragraphs: data?.paragraphs?.length ? data.paragraphs : [""],
    image: { ...DEFAULT.image, ...data?.image },
  });

  function setParagraphs(i, v) { setForm((p) => { const arr = [...p.paragraphs]; arr[i] = v; return { ...p, paragraphs: arr }; }); }
  function setImage(field, value) { setForm((p) => ({ ...p, image: { ...p.image, [field]: value } })); }

  return (
    <SectionWrapper title="Story" onSave={() => onSave(form)} saving={saving}>
      <Field label="Headline" value={form.headline} onChange={(v) => setForm((p) => ({ ...p, headline: v }))} />
      <ArrayField label="Paragraphs" items={form.paragraphs} textarea onChange={setParagraphs} onAdd={() => setForm((p) => ({ ...p, paragraphs: [...p.paragraphs, ""] }))} onRemove={(i) => setForm((p) => ({ ...p, paragraphs: p.paragraphs.filter((_, idx) => idx !== i) }))} />
      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mt-2">Image</p>
      <Field label="Image URL" value={form.image.imageUrl} onChange={(v) => setImage("imageUrl", v)} />
      <Field label="Storage Key" value={form.image.storageKey} onChange={(v) => setImage("storageKey", v)} />
    </SectionWrapper>
  );
}
