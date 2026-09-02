"use client";
import { useState, useEffect } from "react";
import { X, Upload } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { Field } from "./HeroSection";
import { ArrayField } from "./WhySection";
import { toast } from "react-toastify";

const DEFAULT = {
  headline: "", intro: "",
  paragraphs: [""], achievements: [""], closing: [""], takeaways: [""],
  image: { imageUrl: "", storageKey: "" },
};

function init(d) {
  return {
    ...DEFAULT, ...d,
    paragraphs: d?.paragraphs?.length ? d.paragraphs : [""],
    achievements: d?.achievements?.length ? d.achievements : [""],
    closing: d?.closing?.length ? d.closing : [""],
    takeaways: d?.takeaways?.length ? d.takeaways : [""],
    image: { ...DEFAULT.image, ...d?.image },
  };
}

export default function FounderSection({ data, onSave, saving }) {
  const [form, setForm] = useState(init(data));
  const [imagePreview, setImagePreview] = useState(data?.image?.imageUrl || null);
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setForm(init(data));
    setImagePreview(data?.image?.imageUrl || null);
    setImageFile(null);
  }, [JSON.stringify(data)]);

  function setArr(key, i, v) { setForm((p) => { const arr = [...p[key]]; arr[i] = v; return { ...p, [key]: arr }; }); }
  function addArr(key) { setForm((p) => ({ ...p, [key]: [...p[key], ""] })); }
  function removeArr(key, i) { setForm((p) => ({ ...p, [key]: p[key].filter((_, idx) => idx !== i) })); }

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
        imageData = (await res.json()).data;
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
    <SectionWrapper title="Founder" onSave={handleSave} saving={saving || uploading}>
      <Field label="Headline" value={form.headline} onChange={(v) => setForm((p) => ({ ...p, headline: v }))} />
      <Field label="Intro" textarea value={form.intro} onChange={(v) => setForm((p) => ({ ...p, intro: v }))} />

      {[["paragraphs", "Paragraphs", true], ["achievements", "Achievements", false], ["closing", "Closing", true], ["takeaways", "Takeaways", false]].map(([key, label, textarea]) => (
        <ArrayField key={key} label={label} items={form[key]} textarea={textarea}
          onChange={(i, v) => setArr(key, i, v)}
          onAdd={() => addArr(key)}
          onRemove={(i) => removeArr(key, i)}
        />
      ))}

      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mt-2">Image</p>
      {imagePreview ? (
        <div className="relative w-full h-48 rounded-xl overflow-hidden border border-gray-200">
          <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
          <button type="button" onClick={clearImage} className="absolute top-2 right-2 w-8 h-8 bg-black/60 hover:bg-black text-white rounded-full flex items-center justify-center transition">
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <label htmlFor="founder-image" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-gray-500 hover:bg-gray-50 transition">
          <Upload className="w-7 h-7 text-gray-400 mb-2" />
          <p className="text-sm font-medium text-gray-600">Click to upload image</p>
          <p className="text-xs text-gray-400 mt-1">Only WEBP • Max 1MB</p>
          <input id="founder-image" type="file" accept="image/webp" onChange={handleImageChange} className="hidden" />
        </label>
      )}
    </SectionWrapper>
  );
}
