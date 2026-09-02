"use client";
import { useState } from "react";
import SectionWrapper from "./SectionWrapper";
import { Field } from "./HeroSection";
import { ArrayField } from "./WhySection";

const DEFAULT = {
  headline: "",
  name: "",
  title: "",
  bio: [""],
  credentials: [""],
  image: { imageUrl: "", storageKey: "" },
};

export default function FounderSection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    bio: data?.bio?.length ? data.bio : [""],
    credentials: data?.credentials?.length ? data.credentials : [""],
    image: { ...DEFAULT.image, ...data?.image },
  });

  function setArr(key, i, v) { setForm((p) => { const arr = [...p[key]]; arr[i] = v; return { ...p, [key]: arr }; }); }
  function addArr(key) { setForm((p) => ({ ...p, [key]: [...p[key], ""] })); }
  function removeArr(key, i) { setForm((p) => ({ ...p, [key]: p[key].filter((_, idx) => idx !== i) })); }
  function setImage(field, value) { setForm((p) => ({ ...p, image: { ...p.image, [field]: value } })); }

  return (
    <SectionWrapper title="Founder" onSave={() => onSave(form)} saving={saving}>
      <Field label="Section Headline" value={form.headline} onChange={(v) => setForm((p) => ({ ...p, headline: v }))} />
      <div className="grid grid-cols-2 gap-4">
        <Field label="Name" value={form.name} onChange={(v) => setForm((p) => ({ ...p, name: v }))} />
        <Field label="Title / Role" value={form.title} onChange={(v) => setForm((p) => ({ ...p, title: v }))} />
      </div>
      <ArrayField label="Bio Paragraphs" items={form.bio} textarea onChange={(i, v) => setArr("bio", i, v)} onAdd={() => addArr("bio")} onRemove={(i) => removeArr("bio", i)} />
      <ArrayField label="Credentials" items={form.credentials} onChange={(i, v) => setArr("credentials", i, v)} onAdd={() => addArr("credentials")} onRemove={(i) => removeArr("credentials", i)} />
      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mt-2">Image</p>
      <Field label="Image URL" value={form.image.imageUrl} onChange={(v) => setImage("imageUrl", v)} />
      <Field label="Storage Key" value={form.image.storageKey} onChange={(v) => setImage("storageKey", v)} />
    </SectionWrapper>
  );
}
