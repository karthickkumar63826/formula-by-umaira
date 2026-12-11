"use client";
import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";
import { ArrayField } from "@/components/admin/ArrayField";

const DEFAULT = {
  headline: "Don't Just Watch. Make It With Us.",
  paragraphs: [
    "Learn by doing with a complete formulation, from raw materials to your finished serum.",
    "Get the required ingredients in your free kit. Shipping is included in the registration fee.",
    "Learn in Tamil and English with clear explanations from a cosmetic chemist who develops products.",
    "Understand why ingredients, measurements and mixing methods matter, not only the steps to follow.",
    "Your ₹999 registration includes the live class, raw materials kit, shipping and course completion certificate.",
  ],
};

export default function WebinarDifferenceSection({ data, onSave, saving }) {
  const [form, setForm] = useState(init(data));

  useEffect(() => {
    setForm(init(data));
  }, [JSON.stringify(data)]);

  function init(d) {
    return {
      ...DEFAULT,
      ...d,
      paragraphs: d?.paragraphs?.length ? d.paragraphs : DEFAULT.paragraphs,
    };
  }

  function setArr(i, v) {
    setForm((p) => {
      const arr = [...p.paragraphs];
      arr[i] = v;
      return { ...p, paragraphs: arr };
    });
  }

  return (
    <SectionWrapper
      title="Webinar Difference"
      onSave={() => onSave(form)}
      saving={saving}
    >
      <Field
        label="Headline"
        value={form.headline}
        onChange={(v) => setForm((p) => ({ ...p, headline: v }))}
      />

      <ArrayField
        label="Paragraphs"
        items={form.paragraphs}
        textarea
        onChange={(i, v) => setArr(i, v)}
        onAdd={() =>
          setForm((p) => ({ ...p, paragraphs: [...p.paragraphs, ""] }))
        }
        onRemove={(i) =>
          setForm((p) => ({
            ...p,
            paragraphs: p.paragraphs.filter((_, idx) => idx !== i),
          }))
        }
      />
    </SectionWrapper>
  );
}
