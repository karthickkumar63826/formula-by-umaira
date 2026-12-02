"use client";
import { useState, useEffect } from "react";
import { X, Upload } from "lucide-react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";
import { SubHeading } from "@/components/admin/SubHeading";
import { ArrayField } from "@/components/admin/ArrayField";
import { toast } from "react-toastify";

const DEFAULT = {
  headline: "Fast Whitening Serum Formulation",
  subheadline: "Masterclass",
  price: "999",
  startAt: "",
  details: {
    session: "Morning Session",
    experience: "No Previous Experience Required",
    language: "Tamil & English",
  },
  included: "FREE KIT + SHIPPING + CERTIFICATE",
  welcomeVideoUrl: "",
  achievements: [],
};

function toLocalDateTime(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);
}

function createForm(data, webinar) {
  return {
    ...DEFAULT,
    ...data,
    price: String(
      data?.price ??
        (Number(webinar?.price) > 0 ? webinar.price : DEFAULT.price),
    ),
    startAt: toLocalDateTime(data?.startAt || webinar?.startAt),
    details: { ...DEFAULT.details, ...data?.details },
    image: { ...DEFAULT.image, ...data?.image },
    cta: { ...DEFAULT.cta, ...data?.cta },
  };
}

export default function HeroSection({ data, webinar, onSave, saving }) {
  const [form, setForm] = useState(() => createForm(data, webinar));
  const [imagePreview, setImagePreview] = useState(
    data?.image?.imageUrl || null,
  );
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setForm(createForm(data, webinar));
    setImagePreview(data?.image?.imageUrl || null);
    setImageFile(null);
  }, [
    JSON.stringify(data),
    webinar?.price,
    webinar?.startAt,
  ]);

  function set(field, value) {
    setForm((p) => ({ ...p, [field]: value }));
  }
  function setCta(field, value) {
    setForm((p) => ({ ...p, cta: { ...p.cta, [field]: value } }));
  }
  function setDetail(field, value) {
    setForm((p) => ({ ...p, details: { ...p.details, [field]: value } }));
  }
  function setAchievement(index, value) {
    setForm((p) => {
      const achievements = [...(p.achievements || [])];
      achievements[index] = value;
      return { ...p, achievements };
    });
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

    onSave({
      ...form,
      image: imageData,
      startAt: form.startAt ? new Date(form.startAt).toISOString() : "",
    });
  }

  return (
    <SectionWrapper
      title="Course hero"
      onSave={handleSave}
      saving={saving || uploading}
    >
      <Field
        label="Headline"
        value={form.headline}
        onChange={(v) => set("headline", v)}
      />
      <Field
        label="Subheadline"
        textarea
        value={form.subheadline}
        onChange={(v) => set("subheadline", v)}
      />

      <SubHeading label="Masterclass details shown on the hero" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Registration price (INR)"
          value={form.price}
          onChange={(v) => set("price", v)}
          type="number"
          min="0"
          step="1"
        />
        <Field
          label="Class date and time"
          value={form.startAt}
          onChange={(v) => set("startAt", v)}
          type="datetime-local"
        />
        <Field
          label="Session"
          value={form.details.session}
          onChange={(v) => setDetail("session", v)}
        />
        <Field
          label="Experience requirement"
          value={form.details.experience}
          onChange={(v) => setDetail("experience", v)}
        />
        <Field
          label="Language"
          value={form.details.language}
          onChange={(v) => setDetail("language", v)}
        />
      </div>
      <div className="mt-5">
        <Field
          label="Included with registration"
          value={form.included || ""}
          onChange={(v) => set("included", v)}
        />
      </div>
      <div className="mt-5 space-y-2">
        <Field
          label="Mentor welcome YouTube URL"
          value={form.welcomeVideoUrl || ""}
          onChange={(v) => set("welcomeVideoUrl", v)}
        />
        <p className="text-xs leading-5 text-slate-500">Paste a YouTube watch, youtu.be, Shorts or embed URL. It will appear in the welcome video section below the hero.</p>
      </div>
      <ArrayField
        label="Trust indicators"
        items={form.achievements || []}
        onChange={setAchievement}
        onAdd={() => set("achievements", [...(form.achievements || []), ""])}
        onRemove={(index) =>
          set("achievements", form.achievements.filter((_, i) => i !== index))
        }
      />
    </SectionWrapper>
  );
}
