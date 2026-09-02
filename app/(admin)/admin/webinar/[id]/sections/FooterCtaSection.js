"use client";
import { useState } from "react";
import SectionWrapper from "./SectionWrapper";
import { Field } from "./HeroSection";

const DEFAULT = {
  headline: "",
  subtext: "",
  cta: { text: "", priceText: "", supportingText: "" },
};

export default function FooterCtaSection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    cta: { ...DEFAULT.cta, ...data?.cta },
  });

  function setCta(field, value) { setForm((p) => ({ ...p, cta: { ...p.cta, [field]: value } })); }

  return (
    <SectionWrapper title="Footer CTA" onSave={() => onSave(form)} saving={saving}>
      <Field label="Headline" value={form.headline} onChange={(v) => setForm((p) => ({ ...p, headline: v }))} />
      <Field label="Subtext" textarea value={form.subtext} onChange={(v) => setForm((p) => ({ ...p, subtext: v }))} />
      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mt-2">CTA</p>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Button Text" value={form.cta.text} onChange={(v) => setCta("text", v)} />
        <Field label="Price Text" value={form.cta.priceText} onChange={(v) => setCta("priceText", v)} />
        <Field label="Supporting Text" value={form.cta.supportingText} onChange={(v) => setCta("supportingText", v)} />
      </div>
    </SectionWrapper>
  );
}
