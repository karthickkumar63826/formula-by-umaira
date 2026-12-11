"use client";
import { useState, useEffect } from "react";
import { X, Upload } from "lucide-react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";
import { SubHeading } from "@/components/admin/SubHeading";
import { ArrayField } from "@/components/admin/ArrayField";
import { toast } from "react-toastify";

const DEFAULT = {
  headline: "I Don't Just Teach Formulations. I Create Them.",
  intro: "Umaira Habib · Cosmetic Chemist · Formulator · Entrepreneur · Educator",
  paragraphs: [
    "Founder of Honey N Beaute and Formula By Umaira, Umaira has spent nearly a decade learning ingredients, developing formulations and creating skincare and haircare products.",
    "Her teaching is practical and simple: understand what you are doing and why, not only memorise a formula.",
  ],
  achievements: [
    "Nearly 10 years of industry experience",
    "9 years building Honey N Beaute",
    "400K+ customers served by Honey N Beaute",
    "300+ students trained",
  ],
  closing: ["Real experience. Practical knowledge. Simple teaching."],
  takeaways: ["2-hour live masterclass", "Complete serum formulation", "Free raw materials kit", "Shipping included", "Tamil and English instruction", "Course completion certificate"],
  image: { imageUrl: "", storageKey: "" },
};

function init(d) {
  return {
    ...DEFAULT,
    ...d,
    paragraphs: d?.paragraphs?.length ? d.paragraphs : DEFAULT.paragraphs,
    achievements: d?.achievements?.length ? d.achievements : DEFAULT.achievements,
    closing: d?.closing?.length ? d.closing : DEFAULT.closing,
    takeaways: d?.takeaways?.length ? d.takeaways : DEFAULT.takeaways,
    image: { ...DEFAULT.image, ...d?.image },
  };
}

export default function FounderSection({ data, onSave, saving }) {
  const [form, setForm] = useState(init(data));
  const [imagePreview, setImagePreview] = useState(
    data?.image?.imageUrl || null,
  );
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setForm(init(data));
    setImagePreview(data?.image?.imageUrl || null);
    setImageFile(null);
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

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== "image/webp") {
      toast.error("Only WEBP images are allowed");
      e.target.value = "";
      return;
    }
    if (file.size > 1 * 1024 * 1024) {
      toast.error("Image size must be under 1MB");
      e.target.value = "";
      return;
    }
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
        const res = await fetch("/api/admin/media", {
          method: "POST",
          body: fd,
        });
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
    <SectionWrapper
      title="Founder"
      onSave={handleSave}
      saving={saving || uploading}
    >
      <Field
        label="Headline"
        value={form.headline}
        onChange={(v) => setForm((p) => ({ ...p, headline: v }))}
      />
      <Field
        label="Intro"
        textarea
        value={form.intro}
        onChange={(v) => setForm((p) => ({ ...p, intro: v }))}
      />
      <p className="-mt-2 rounded-xl border border-[#d8bb83]/50 bg-[#fbf7ed] p-3 text-xs leading-5 text-[#5f625e]">Verify every experience and customer/student figure before publishing. Customer totals must be labelled as Honey N Beaute customers.</p>

      {[
        ["paragraphs", "Paragraphs", true],
        ["achievements", "Achievements", false],
        ["closing", "Closing", true],
        ["takeaways", "Takeaways", false],
      ].map(([key, label, textarea]) => (
        <ArrayField
          key={key}
          label={label}
          items={form[key]}
          textarea={textarea}
          onChange={(i, v) => setArr(key, i, v)}
          onAdd={() => addArr(key)}
          onRemove={(i) => removeArr(key, i)}
        />
      ))}

      <SubHeading label="Original professional mentor photograph" />
      {imagePreview ? (
        <div className="relative w-full h-48 rounded-xl overflow-hidden border border-slate-200">
          <img
            src={imagePreview}
            alt="Preview"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={clearImage}
            className="absolute top-2 right-2 w-8 h-8 bg-black/70 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <label
          htmlFor="founder-image"
          className="group flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer bg-slate-50 hover:border-indigo-400 hover:bg-indigo-50/50 transition"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 group-hover:bg-indigo-100 transition mb-2">
            <Upload className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 transition" />
          </span>
          <p className="text-sm font-semibold text-slate-600 group-hover:text-indigo-600 transition">
            Click to upload image
          </p>
          <p className="text-xs text-slate-400 mt-0.5">WEBP only · Max 1MB</p>
          <input
            id="founder-image"
            type="file"
            accept="image/webp"
            onChange={handleImageChange}
            className="hidden"
          />
        </label>
      )}
    </SectionWrapper>
  );
}
