"use client";
import { useState, useEffect } from "react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";
import { ArrayField } from "@/components/admin/ArrayField";

const DEFAULT = { headline: "", items: [""], paragraphs: [""] };

function init(d) {
  return {
    ...DEFAULT,
    ...d,
    items: d?.items?.length ? d.items : [""],
    paragraphs: d?.paragraphs?.length ? d.paragraphs : [""],
  };
}

export default function TargetAudienceSection({ data, onSave, saving }) {
  const [form, setForm] = useState(init(data));

  useEffect(() => {
    setForm(init(data));
  }, [JSON.stringify(data)]);

  return (
    <SectionWrapper
      title="Target Audience"
      onSave={() => onSave(form)}
      saving={saving}
    >
      <Field
        label="Headline"
        value={form.headline}
        onChange={(v) => setForm((p) => ({ ...p, headline: v }))}
      />

      <ArrayField
        label="Audience Items"
        items={form.items}
        onChange={(i, v) =>
          setForm((p) => {
            const items = [...p.items];
            items[i] = v;
            return { ...p, items };
          })
        }
        onAdd={() => setForm((p) => ({ ...p, items: [...p.items, ""] }))}
        onRemove={(i) =>
          setForm((p) => ({
            ...p,
            items: p.items.filter((_, idx) => idx !== i),
          }))
        }
      />

      <ArrayField
        label="Paragraphs"
        items={form.paragraphs}
        textarea
        onChange={(i, v) =>
          setForm((p) => {
            const paragraphs = [...p.paragraphs];
            paragraphs[i] = v;
            return { ...p, paragraphs };
          })
        }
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
