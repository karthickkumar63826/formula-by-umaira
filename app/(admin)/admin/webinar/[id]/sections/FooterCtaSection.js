"use client";
import { useState, useEffect } from "react";
import SectionWrapper from "./SectionWrapper";
import { Field } from "./HeroSection";
import { ArrayField } from "./WhySection";

const DEFAULT = {
  headline: "", closingText: "", postscript: "",
  paragraphs: [""], benefits: [""],
  cta: { text: "" }, secondaryCta: { text: "" },
};

function init(d) {
  return {
    ...DEFAULT, ...d,
    paragraphs: d?.paragraphs?.length ? d.paragraphs : [""],
    benefits: d?.benefits?.length ? d.benefits : [""],
    cta: { ...DEFAULT.cta, ...d?.cta },
    secondaryCta: { ...DEFAULT.secondaryCta, ...d?.secondaryCta },
  };
}

export default function FooterCtaSection({ data, onSave, saving }) {
  const [form, setForm] = useState(init(data));

  useEffect(() => { setForm(init(data)); }, [JSON.stringify(data)]);

  function setArr(key, i, v) { setForm((p) => { const arr = [...p[key]]; arr[i] = v; return { ...p, [key]: arr }; }); }
  function addArr(key) { setForm((p) => ({ ...p, [key]: [...p[key], ""] })); }
  function removeArr(key, i) { setForm((p) => ({ ...p, [key]: p[key].filter((_, idx) => idx !== i) })); }

  return (
    <SectionWrapper title="Footer CTA" onSave={() => onSave(form)} saving={saving}>
      <Field label="Headline" value={form.headline} onChange={(v) => setForm((p) => ({ ...p, headline: v }))} />

      <ArrayField label="Paragraphs" items={form.paragraphs} textarea
        onChange={(i, v) => setArr("paragraphs", i, v)}
        onAdd={() => addArr("paragraphs")}
        onRemove={(i) => removeArr("paragraphs", i)}
      />

      <ArrayField label="Benefits" items={form.benefits}
        onChange={(i, v) => setArr("benefits", i, v)}
        onAdd={() => addArr("benefits")}
        onRemove={(i) => removeArr("benefits", i)}
      />

      <Field label="Closing Text" textarea value={form.closingText} onChange={(v) => setForm((p) => ({ ...p, closingText: v }))} />

      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mt-2">CTA</p>
      <Field label="Button Text" value={form.cta.text} onChange={(v) => setForm((p) => ({ ...p, cta: { ...p.cta, text: v } }))} />

      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mt-2">Secondary CTA</p>
      <Field label="Button Text" value={form.secondaryCta.text} onChange={(v) => setForm((p) => ({ ...p, secondaryCta: { ...p.secondaryCta, text: v } }))} />

      <Field label="Postscript" value={form.postscript} onChange={(v) => setForm((p) => ({ ...p, postscript: v }))} />
    </SectionWrapper>
  );
}
