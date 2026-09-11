"use client";
import { useState, useEffect } from "react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";
import { ArrayField } from "@/components/admin/ArrayField";

const EMPTY_GROUP = { headline: "", items: [""] };
const DEFAULT = { for: { ...EMPTY_GROUP }, notFor: { ...EMPTY_GROUP } };

function init(d) {
  return {
    for: {
      ...EMPTY_GROUP,
      ...d?.for,
      items: d?.for?.items?.length ? d.for.items : [""],
    },
    notFor: {
      ...EMPTY_GROUP,
      ...d?.notFor,
      items: d?.notFor?.items?.length ? d.notFor.items : [""],
    },
  };
}

export default function AudienceFitSection({ data, onSave, saving }) {
  const [form, setForm] = useState(init(data));

  useEffect(() => {
    setForm(init(data));
  }, [JSON.stringify(data)]);

  function setGroup(key, field, val) {
    setForm((p) => ({ ...p, [key]: { ...p[key], [field]: val } }));
  }
  function setItem(key, i, v) {
    setForm((p) => {
      const items = [...p[key].items];
      items[i] = v;
      return { ...p, [key]: { ...p[key], items } };
    });
  }
  function addItem(key) {
    setForm((p) => ({
      ...p,
      [key]: { ...p[key], items: [...p[key].items, ""] },
    }));
  }
  function removeItem(key, i) {
    setForm((p) => ({
      ...p,
      [key]: { ...p[key], items: p[key].items.filter((_, idx) => idx !== i) },
    }));
  }

  return (
    <SectionWrapper
      title="Audience Fit"
      onSave={() => onSave(form)}
      saving={saving}
    >
      {[
        ["for", "For"],
        ["notFor", "Not For"],
      ].map(([key, label]) => (
        <div
          key={key}
          className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3"
        >
          <p className="text-sm font-semibold text-slate-700">{label}</p>
          <Field
            label="Headline"
            value={form[key].headline}
            onChange={(v) => setGroup(key, "headline", v)}
          />
          <ArrayField
            label="Items"
            items={form[key].items}
            onChange={(i, v) => setItem(key, i, v)}
            onAdd={() => addItem(key)}
            onRemove={(i) => removeItem(key, i)}
          />
        </div>
      ))}
    </SectionWrapper>
  );
}
