"use client";
import { useState, useEffect } from "react";
import { X, Upload } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { toast } from "react-toastify";

const DEFAULT = {
  tagline: "",
  headline: "",
  subheadline: "",
  emotionalText: "",
  image: { imageUrl: "", storageKey: "" },
  cta: { text: "", priceText: "", supportingText: "", metaText: "" },
};

export default function HeroSection({ data, onSave, saving }) {
  const [form, setForm] = useState({ ...DEFAULT, ...data, image: { ...DEFAULT.image, ...data?.image }, cta: { ...DEFAULT.cta, ...data?.cta } });
  const [imagePreview, setImagePreview] = useState(data?.image?.imageUrl || null);
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setForm({ ...DEFAULT, ...data, image: { ...DEFAULT.image, ...data?.image }, cta: { ...DEFAULT.cta, ...data?.cta } });
    setImagePreview(data?.image?.imageUrl || null);
    setImageFile(null);
  }, [JSON.stringify(data)]);

  function set(field, value) { setForm((p) => ({ ...p, [field]: value })); }
  function setCta(field, value) { setForm((p) => ({ ...p, cta: { ...p.cta, [field]: value } })); }

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== "image/webp") { toast.error("Only WEBP images are allowed"); e.target.value = ""; return; }
    if (file.size > 1 * 1024 * 1024) { toast.error("Image size must be under 1MB"); e.target.value = ""; return; }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  function clearImage() {
    setImageFile(null);
    setImagePreview(null);
    setForm((p) => ({ ...p, image: { imageUrl: "", storageKey: "" } }));
  }

  async function handleSave() {
    let imageData = form.image;

    if (imageFile) {
      setUploading(true);
      try {
        const fd = new FormData();
        fd.append("file", imageFile);
        const res = await fetch("/api/admin/media", { method: "POST", body: fd });
        if (!res.ok) throw new Error("Image upload failed");
        const result = await res.json();
        imageData = result.data; // { imageUrl, storageKey }
        setForm((p) => ({ ...p, image: imageData }));
        setImageFile(null);
      } catch (err) {
        toast.error(err.message);
        return;
      } finally {
        setUploading(false);
      }
    }

    onSave({ ...form, image: imageData });
  }

  return (
    <SectionWrapper title="Hero" onSave={handleSave} saving={saving || uploading}>
      <Field label="Tagline" value={form.tagline} onChange={(v) => set("tagline", v)} />
      <Field label="Headline" value={form.headline} onChange={(v) => set("headline", v)} />
      <Field label="Subheadline" textarea value={form.subheadline} onChange={(v) => set("subheadline", v)} />
      <Field label="Emotional Text" textarea value={form.emotionalText} onChange={(v) => set("emotionalText", v)} />

      <SubHeading label="Image" />
      {imagePreview ? (
        <div className="relative w-full h-48 rounded-xl overflow-hidden border border-slate-200">
          <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <button type="button" onClick={clearImage} className="absolute top-2 right-2 w-8 h-8 bg-black/70 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <label htmlFor="hero-image" className="group flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer bg-slate-50 hover:border-indigo-400 hover:bg-indigo-50/50 transition">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 group-hover:bg-indigo-100 transition mb-2">
            <Upload className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 transition" />
          </span>
          <p className="text-sm font-semibold text-slate-600 group-hover:text-indigo-600 transition">Click to upload image</p>
          <p className="text-xs text-slate-400 mt-0.5">WEBP only · Max 1MB</p>
          <input id="hero-image" type="file" accept="image/webp" onChange={handleImageChange} className="hidden" />
        </label>
      )}

      <SubHeading label="CTA" />
      <div className="grid grid-cols-2 gap-4">
        <Field label="Button Text" value={form.cta.text} onChange={(v) => setCta("text", v)} />
        <Field label="Price Text" value={form.cta.priceText} onChange={(v) => setCta("priceText", v)} />
        <Field label="Supporting Text" value={form.cta.supportingText} onChange={(v) => setCta("supportingText", v)} />
        <Field label="Meta Text" value={form.cta.metaText} onChange={(v) => setCta("metaText", v)} />
      </div>
    </SectionWrapper>
  );
}

export function Field({ label, value, onChange, textarea }) {
  const cls = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400/20 transition";
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      {textarea ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={3} className={`${cls} py-2.5 resize-none`} />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} className={`${cls} h-11`} />
      )}
    </div>
  );
}

export function SubHeading({ label }) {
  return (
    <div className="flex items-center gap-2 pt-1">
      <div className="h-px flex-1 bg-slate-100" />
      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{label}</span>
      <div className="h-px flex-1 bg-slate-100" />
    </div>
  );
}
