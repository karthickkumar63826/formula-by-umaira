"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Upload, X } from "lucide-react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";
import { toast } from "react-toastify";

const EMPTY = {
  name: "",
  className: "",
  quote: "",
  imageUrl: "",
  videoUrl: "",
};

export default function TestimonialsSection({ data, onSave, saving }) {
  const [uploadingIndex, setUploadingIndex] = useState(null);
  const [form, setForm] = useState({
    headline: "",
    intro: "",
    items: [],
    ...data,
  });
  useEffect(() => {
    setForm({
      headline: "",
      intro: "",
      items: [],
      ...data,
      items: data?.items || [],
    });
  }, [JSON.stringify(data)]);

  function update(index, key, value) {
    setForm((previous) => ({
      ...previous,
      items: previous.items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item,
      ),
    }));
  }

  async function uploadPhoto(index, event) {
    const file = event.target.files?.[0];
    if (!file) return;
    event.target.value = "";
    if (file.type !== "image/webp") {
      toast.error("Only WEBP photos are allowed");
      return;
    }
    if (file.size > 1 * 1024 * 1024) {
      toast.error("Photo size must be under 1MB");
      return;
    }

    setUploadingIndex(index);
    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/admin/media", {
        method: "POST",
        body,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Photo upload failed");
      update(index, "imageUrl", result.data.imageUrl);
      toast.success("Student photo uploaded");
    } catch (error) {
      toast.error(error.message || "Photo upload failed");
    } finally {
      setUploadingIndex(null);
    }
  }

  return (
    <SectionWrapper
      title="Student experiences"
      onSave={() => onSave(form)}
      saving={saving || uploadingIndex !== null}
    >
      <p className="rounded-xl border border-[#d8bb83]/50 bg-[#fbf7ed] p-3 text-xs leading-5 text-[#5f625e]">
        Only add genuine student feedback and real workshop photos or videos.
        Leave this section empty until approved feedback is available.
      </p>
      <Field
        label="Headline"
        value={form.headline}
        onChange={(value) => setForm((p) => ({ ...p, headline: value }))}
      />
      <Field
        label="Intro"
        value={form.intro}
        textarea
        onChange={(value) => setForm((p) => ({ ...p, intro: value }))}
      />
      <button
        type="button"
        onClick={() =>
          setForm((p) => ({ ...p, items: [...p.items, { ...EMPTY }] }))
        }
        className="inline-flex items-center gap-2 rounded-lg border border-[#d8bb83]/60 bg-[#fbf7ed] px-3 py-2 text-sm font-semibold text-[#173d31]"
      >
        <Plus size={15} /> Add verified experience
      </button>
      {form.items.map((item, index) => (
        <div
          key={index}
          className="relative space-y-3 rounded-xl border border-[#e6e0d4] bg-[#fbfcfa] p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#173d31]">
              Student experience {index + 1}
            </span>
            <button
              type="button"
              onClick={() =>
                setForm((p) => ({
                  ...p,
                  items: p.items.filter((_, itemIndex) => itemIndex !== index),
                }))
              }
              className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
              aria-label="Remove experience"
            >
              <Trash2 size={15} />
            </button>
          </div>
          <Field
            label="Student name or approved display name"
            value={item.name || ""}
            onChange={(value) => update(index, "name", value)}
          />
          <Field
            label="Previous class or workshop"
            value={item.className || ""}
            onChange={(value) => update(index, "className", value)}
          />
          <Field
            label="Genuine feedback"
            value={item.quote || ""}
            textarea
            onChange={(value) => update(index, "quote", value)}
          />
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              Student photo (optional)
            </label>
            {item.imageUrl && (
              <div className="relative h-40 overflow-hidden rounded-xl border border-slate-200 bg-white">
                <img
                  src={item.imageUrl}
                  alt={`Student experience ${index + 1} preview`}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => update(index, "imageUrl", "")}
                  className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-red-600"
                  aria-label="Remove student photo"
                >
                  <X size={15} />
                </button>
              </div>
            )}
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#d8bb83]/60 bg-[#fbf7ed] px-3 py-2 text-sm font-semibold text-[#173d31]">
              <Upload size={15} />
              {uploadingIndex === index
                ? "Uploading photo..."
                : item.imageUrl
                  ? "Replace photo"
                  : "Upload photo"}
              <input
                type="file"
                accept="image/webp"
                onChange={(event) => uploadPhoto(index, event)}
                disabled={uploadingIndex !== null}
                className="sr-only"
              />
            </label>
            <p className="text-xs text-slate-500">WEBP only, up to 1MB.</p>
          </div>
          <Field
            label="Original video URL (optional)"
            value={item.videoUrl || ""}
            onChange={(value) => update(index, "videoUrl", value)}
          />
        </div>
      ))}
    </SectionWrapper>
  );
}
