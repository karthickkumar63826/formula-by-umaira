"use client";

import { useEffect, useState } from "react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { ArrayField } from "@/components/admin/ArrayField";
import { Field } from "@/components/admin/Field";

const DEFAULT = {
  eyebrow: "Your complete masterclass package",
  headline: "Here’s everything you get:",
  items: [
    "2 Hours Live Online Masterclass",
    "One Complete Fast Whitening Serum Formulation",
    "FREE Raw Materials Kit",
    "FREE Kit Shipping",
    "Expert Guidance From a Cosmetic Chemist",
    "Tamil & English Teaching",
    "Beginner-Friendly Practical Learning",
    "Course Completion Certificate",
  ],
  includedNote: "No separate kit charges. No additional shipping charges.",
  priceLabel: "Everything at just",
  date: "20th December 2026",
  session: "Sunday · Morning Session",
  ctaText: "Book My Seat",
  closing: "Start learning from real experience. Start creating with confidence.",
};

function init(data) {
  return {
    ...DEFAULT,
    ...data,
    items: Array.isArray(data?.items) && data.items.length ? data.items : DEFAULT.items,
  };
}

export default function MasterclassPackageSection({ data, onSave, saving }) {
  const [form, setForm] = useState(() => init(data));

  useEffect(() => {
    setForm(init(data));
  }, [JSON.stringify(data)]);

  function setField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function setItem(index, value) {
    setForm((current) => ({
      ...current,
      items: current.items.map((item, itemIndex) => itemIndex === index ? value : item),
    }));
  }

  return (
    <SectionWrapper
      title="Masterclass Package"
      onSave={() => onSave(form)}
      saving={saving}
    >
      <Field label="Package label" value={form.eyebrow} onChange={(value) => setField("eyebrow", value)} />
      <Field label="Package heading" value={form.headline} onChange={(value) => setField("headline", value)} />
      <ArrayField
        label="What’s included"
        items={form.items}
        textarea
        onChange={setItem}
        onAdd={() => setField("items", [...form.items, ""])}
        onRemove={(index) => setField("items", form.items.filter((_, itemIndex) => itemIndex !== index))}
      />
      <Field label="Kit and shipping note" textarea value={form.includedNote} onChange={(value) => setField("includedNote", value)} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Price label" value={form.priceLabel} onChange={(value) => setField("priceLabel", value)} />
        <Field label="Session date" value={form.date} onChange={(value) => setField("date", value)} />
        <Field label="Session details" value={form.session} onChange={(value) => setField("session", value)} />
      </div>
      <p className="text-xs leading-5 text-slate-500">The amount shown on the page is taken from the webinar&apos;s registration price, so it stays aligned with checkout.</p>
      <Field label="Registration button text" value={form.ctaText} onChange={(value) => setField("ctaText", value)} />
      <Field label="Closing message" textarea value={form.closing} onChange={(value) => setField("closing", value)} />
    </SectionWrapper>
  );
}
