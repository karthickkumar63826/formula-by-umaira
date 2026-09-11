"use client";

import { useEffect, useState } from "react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { ArrayField } from "@/components/admin/ArrayField";
import { Field } from "@/components/admin/Field";

const DEFAULT = {
  headline: "",
  intro: [""],
};

export default function WhySection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    intro: data?.intro?.length ? data.intro : [""],
  });

  useEffect(() => {
    setForm({
      ...DEFAULT,
      ...data,
      intro: data?.intro?.length ? data.intro : [""],
    });
  }, [JSON.stringify(data)]);

  function setArr(key, idx, val) {
    setForm((prev) => {
      const arr = [...prev[key]];
      arr[idx] = val;

      return {
        ...prev,
        [key]: arr,
      };
    });
  }

  function addArr(key) {
    setForm((prev) => ({
      ...prev,
      [key]: [...prev[key], ""],
    }));
  }

  function removeArr(key, idx) {
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== idx),
    }));
  }

  return (
    <SectionWrapper title="Why" onSave={() => onSave(form)} saving={saving}>
      <Field
        label="Headline"
        value={form.headline}
        onChange={(value) =>
          setForm((prev) => ({
            ...prev,
            headline: value,
          }))
        }
      />

      <ArrayField
        label="Intro Paragraphs"
        items={form.intro}
        onChange={(index, value) => setArr("intro", index, value)}
        onAdd={() => addArr("intro")}
        onRemove={(index) => removeArr("intro", index)}
        textarea
      />
    </SectionWrapper>
  );
}
