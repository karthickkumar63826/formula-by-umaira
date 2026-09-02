"use client";
import { useState } from "react";
import SectionWrapper from "./SectionWrapper";
import { Field } from "./HeroSection";
import { ArrayField } from "./WhySection";

const DEFAULT = { headline: "", fits: [""], notFits: [""] };

export default function AudienceFitSection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    fits: data?.fits?.length ? data.fits : [""],
    notFits: data?.notFits?.length ? data.notFits : [""],
  });

  function setArr(key, i, v) { setForm((p) => { const arr = [...p[key]]; arr[i] = v; return { ...p, [key]: arr }; }); }
  function addArr(key) { setForm((p) => ({ ...p, [key]: [...p[key], ""] })); }
  function removeArr(key, i) { setForm((p) => ({ ...p, [key]: p[key].filter((_, idx) => idx !== i) })); }

  return (
    <SectionWrapper title="Audience Fit" onSave={() => onSave(form)} saving={saving}>
      <Field label="Headline" value={form.headline} onChange={(v) => setForm((p) => ({ ...p, headline: v }))} />
      <ArrayField label="This is for you if..." items={form.fits} onChange={(i, v) => setArr("fits", i, v)} onAdd={() => addArr("fits")} onRemove={(i) => removeArr("fits", i)} />
      <ArrayField label="This is NOT for you if..." items={form.notFits} onChange={(i, v) => setArr("notFits", i, v)} onAdd={() => addArr("notFits")} onRemove={(i) => removeArr("notFits", i)} />
    </SectionWrapper>
  );
}
