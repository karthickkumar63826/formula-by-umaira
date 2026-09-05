"use client";
import { useState, useEffect } from "react";
import SectionWrapper from "./SectionWrapper";
import { Field, SubHeading } from "./HeroSection";
import { ArrayField } from "./WhySection";

const DEFAULT = {
  headline: "",
  paragraphs: [""],
  framework: {
    headline: "",
    paragraphs: [""],
    highlight: "",
  },
};

export default function StorySection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    paragraphs: data?.paragraphs?.length ? data.paragraphs : [""],
    framework: {
      ...DEFAULT.framework,
      ...data?.framework,
      paragraphs: data?.framework?.paragraphs?.length
        ? data.framework.paragraphs
        : [""],
    },
  });

  useEffect(() => {
    setForm({
      ...DEFAULT,
      ...data,
      paragraphs: data?.paragraphs?.length ? data.paragraphs : [""],
      framework: {
        ...DEFAULT.framework,
        ...data?.framework,
        paragraphs: data?.framework?.paragraphs?.length
          ? data.framework.paragraphs
          : [""],
      },
    });
  }, [JSON.stringify(data)]);

  function setArr(key, i, v) {
    setForm((p) => {
      const arr = [...p[key]];
      arr[i] = v;
      return { ...p, [key]: arr };
    });
  }
  function addArr(key) {
    setForm((p) => ({ ...p, [key]: [...p[key], ""] }));
  }
  function removeArr(key, i) {
    setForm((p) => ({ ...p, [key]: p[key].filter((_, idx) => idx !== i) }));
  }

  function setFramework(field, value) {
    setForm((p) => ({ ...p, framework: { ...p.framework, [field]: value } }));
  }
  function setFrameworkArr(i, v) {
    setForm((p) => {
      const arr = [...p.framework.paragraphs];
      arr[i] = v;
      return { ...p, framework: { ...p.framework, paragraphs: arr } };
    });
  }

  return (
    <SectionWrapper title="Story" onSave={() => onSave(form)} saving={saving}>
      <Field
        label="Headline"
        value={form.headline}
        onChange={(v) => setForm((p) => ({ ...p, headline: v }))}
      />

      <ArrayField
        label="Paragraphs"
        items={form.paragraphs}
        textarea
        onChange={(i, v) => setArr("paragraphs", i, v)}
        onAdd={() => addArr("paragraphs")}
        onRemove={(i) => removeArr("paragraphs", i)}
      />

      <SubHeading label="Framework" />
      <Field
        label="Framework Headline"
        value={form.framework.headline}
        onChange={(v) => setFramework("headline", v)}
      />
      <ArrayField
        label="Framework Paragraphs"
        items={form.framework.paragraphs}
        textarea
        onChange={(i, v) => setFrameworkArr(i, v)}
        onAdd={() =>
          setForm((p) => ({
            ...p,
            framework: {
              ...p.framework,
              paragraphs: [...p.framework.paragraphs, ""],
            },
          }))
        }
        onRemove={(i) =>
          setForm((p) => ({
            ...p,
            framework: {
              ...p.framework,
              paragraphs: p.framework.paragraphs.filter((_, idx) => idx !== i),
            },
          }))
        }
      />
      <Field
        label="Highlight"
        textarea
        value={form.framework.highlight}
        onChange={(v) => setFramework("highlight", v)}
      />
    </SectionWrapper>
  );
}
