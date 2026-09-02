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

      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mt-2">Image</p>
      {imagePreview ? (
        <div className="relative w-full h-48 rounded-xl overflow-hidden border border-gray-200">
          <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
          <button type="button" onClick={clearImage} className="absolute top-2 right-2 w-8 h-8 bg-black/60 hover:bg-black text-white rounded-full flex items-center justify-center transition">
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <label htmlFor="hero-image" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-gray-500 hover:bg-gray-50 transition">
          <Upload className="w-7 h-7 text-gray-400 mb-2" />
          <p className="text-sm font-medium text-gray-600">Click to upload image</p>
          <p className="text-xs text-gray-400 mt-1">Only WEBP • Max 1MB</p>
          <input id="hero-image" type="file" accept="image/webp" onChange={handleImageChange} className="hidden" />
        </label>
      )}

      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mt-2">CTA</p>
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
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
      {textarea ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={3} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition resize-none text-sm" />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} className="w-full h-10 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition text-sm" />
      )}
    </div>
  );
}
