"use client";

import { useEffect, useState } from "react";
import { X, Upload } from "lucide-react";
import { toast } from "react-toastify";

import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";
import { SubHeading } from "@/components/admin/SubHeading";
import { ArrayField } from "@/components/admin/ArrayField";

const DEFAULT = {
  headline: "",
  paragraphs: [""],
  image: {
    imageUrl: "",
    storageKey: "",
  },
};

export default function StorySection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    paragraphs: data?.paragraphs?.length ? data.paragraphs : [""],
    image: {
      ...DEFAULT.image,
      ...data?.image,
    },
  });

  const [imagePreview, setImagePreview] = useState(
    data?.image?.imageUrl || null,
  );

  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setForm({
      ...DEFAULT,
      ...data,
      paragraphs: data?.paragraphs?.length ? data.paragraphs : [""],
      image: {
        ...DEFAULT.image,
        ...data?.image,
      },
    });

    setImagePreview(data?.image?.imageUrl || null);
    setImageFile(null);
  }, [JSON.stringify(data)]);

  /* =========================================================
     BASIC FIELD
  ========================================================= */

  function set(field, value) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  /* =========================================================
     ARRAY
  ========================================================= */

  function setArr(key, index, value) {
    setForm((prev) => {
      const arr = [...prev[key]];
      arr[index] = value;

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

  function removeArr(key, index) {
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, idx) => idx !== index),
    }));
  }

  /* =========================================================
     IMAGE
  ========================================================= */

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (file.type !== "image/webp") {
      toast.error("Only WEBP images are allowed");
      event.target.value = "";
      return;
    }

    if (file.size > 1 * 1024 * 1024) {
      toast.error("Image size must be under 1MB");
      event.target.value = "";
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  function clearImage() {
    setImageFile(null);
    setImagePreview(null);

    setForm((prev) => ({
      ...prev,
      image: {
        imageUrl: "",
        storageKey: "",
      },
    }));
  }

  /* =========================================================
     SAVE
  ========================================================= */

  async function handleSave() {
    let imageData = form.image;

    /*
     * Upload new image only when the user selected
     * a new file.
     */
    if (imageFile) {
      setUploading(true);

      try {
        const formData = new FormData();

        formData.append("file", imageFile);

        const response = await fetch("/api/admin/media", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          throw new Error("Image upload failed");
        }

        const result = await response.json();

        imageData = result.data;

        setForm((prev) => ({
          ...prev,
          image: imageData,
        }));

        setImageFile(null);
      } catch (error) {
        toast.error(error.message || "Image upload failed");
        return;
      } finally {
        setUploading(false);
      }
    }

    /*
     * Save complete Story data
     */
    onSave({
      ...form,
      image: imageData,
    });
  }

  return (
    <SectionWrapper
      title="Story"
      onSave={handleSave}
      saving={saving || uploading}
    >
      {/* =====================================================
          HEADLINE
      ====================================================== */}

      <Field
        label="Headline"
        value={form.headline}
        onChange={(value) => set("headline", value)}
      />

      {/* =====================================================
          PARAGRAPHS
      ====================================================== */}

      <ArrayField
        label="Paragraphs"
        items={form.paragraphs}
        textarea
        onChange={(index, value) => setArr("paragraphs", index, value)}
        onAdd={() => addArr("paragraphs")}
        onRemove={(index) => removeArr("paragraphs", index)}
      />

      {/* =====================================================
          STORY IMAGE
      ====================================================== */}

      <SubHeading label="ISO Certificate" />

      {imagePreview ? (
        <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          {/* Preview */}

          <div className="relative flex h-64 items-center justify-center p-4">
            <img
              src={imagePreview}
              alt="ISO Certificate Preview"
              className="h-full w-full object-contain"
            />
          </div>

          {/* Overlay */}

          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/30 to-transparent" />

          {/* Remove */}

          <button
            type="button"
            onClick={clearImage}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <label
          htmlFor="story-image"
          className="group flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 transition hover:border-indigo-400 hover:bg-indigo-50/50"
        >
          <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 transition group-hover:bg-indigo-100">
            <Upload className="h-5 w-5 text-slate-400 transition group-hover:text-indigo-500" />
          </span>

          <p className="text-sm font-semibold text-slate-600 transition group-hover:text-indigo-600">
            Click to upload ISO certificate
          </p>

          <p className="mt-0.5 text-xs text-slate-400">WEBP only · Max 1MB</p>

          <input
            id="story-image"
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
