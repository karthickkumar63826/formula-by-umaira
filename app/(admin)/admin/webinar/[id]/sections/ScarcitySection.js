"use client";
import { useState, useEffect } from "react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";
import { ArrayField } from "@/components/admin/ArrayField";

const DEFAULT = {
  headline: "",
  seatText: "",
  deadline: "",
  urgencyPoints: [""],
};

export default function ScarcitySection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    urgencyPoints: data?.urgencyPoints?.length ? data.urgencyPoints : [""],
  });

  useEffect(() => {
    setForm({
      ...DEFAULT,
      ...data,
      urgencyPoints: data?.urgencyPoints?.length ? data.urgencyPoints : [""],
    });
  }, [JSON.stringify(data)]);

  function setArr(key, i, v) {
    setForm((p) => {
      const arr = [...p[key]];
      arr[i] = v;
      return { ...p, [key]: arr };
    });
  }

  return (
    <SectionWrapper
      title="Scarcity"
      onSave={() => onSave(form)}
      saving={saving}
    >
      <Field
        label="Headline"
        value={form.headline}
        onChange={(v) => setForm((p) => ({ ...p, headline: v }))}
      />
      <div className="grid grid-cols-2 gap-4">
        <Field
          label="Seat Text"
          value={form.seatText}
          onChange={(v) => setForm((p) => ({ ...p, seatText: v }))}
        />
        <Field
          label="Deadline"
          value={form.deadline}
          onChange={(v) => setForm((p) => ({ ...p, deadline: v }))}
        />
      </div>
      <ArrayField
        label="Urgency Points"
        items={form.urgencyPoints}
        onChange={(i, v) => setArr("urgencyPoints", i, v)}
        onAdd={() =>
          setForm((p) => ({ ...p, urgencyPoints: [...p.urgencyPoints, ""] }))
        }
        onRemove={(i) =>
          setForm((p) => ({
            ...p,
            urgencyPoints: p.urgencyPoints.filter((_, idx) => idx !== i),
          }))
        }
      />
    </SectionWrapper>
  );
}
