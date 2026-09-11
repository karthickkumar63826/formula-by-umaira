"use client";
import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";
import { ArrayField } from "@/components/admin/ArrayField";

const DEFAULT = {
  headline: "",
  paragraphs: [""],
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
      paragraphs: d?.paragraphs?.length ? d.paragraphs : [""],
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
