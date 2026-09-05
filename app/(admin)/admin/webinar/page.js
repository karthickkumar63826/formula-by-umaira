"use client";

import { useState, useEffect } from "react";
import {
  CalendarDays,
  Users,
  Plus,
  Clock3,
  Edit,
  Sparkles,
  Video,
  BarChart3,
  CheckCircle2,
  Timer,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "react-toastify";
import WebinarFormModal from "./WebinarFormModal";
import { useRouter } from "next/navigation";

export default function WebinarPage() {
  const router = useRouter();
  const [webinars, setWebinars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingWebinar, setEditingWebinar] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const emptyForm = {
    image: null,
    title: "",
    slug: "",
    status: "DRAFT",
    price: "",
    currency: "INR",
    seat_limit: "",
    start_at: "",
    duration_minutes: "",
    whatsapp_community_link: "",
    seo_title: "",
    seo_description: "",
    seo_keywords: "",
    theme: "PINK",
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetchWebinars();
  }, []);

  async function fetchWebinars() {
    try {
      setLoading(true);
      setError("");
      const response = await fetch("/api/admin/webinars");
      if (!response.ok) throw new Error("Failed to fetch webinars");
      const result = await response.json();
      if (result.success) setWebinars(result.data);
      else throw new Error("Failed to fetch webinars");
    } catch {
      setError("Failed to load webinars");
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "title") {
        updated.slug = value
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-");
      }
      return updated;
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
    setImagePreview(URL.createObjectURL(file));
    setForm((prev) => ({ ...prev, image: file }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormLoading(true);
    try {
      let imageData = null;
      if (form.image instanceof File) {
        const imageForm = new FormData();
        imageForm.append("file", form.image);
        const uploadRes = await fetch("/api/admin/media", {
          method: "POST",
          body: imageForm,
        });
        if (!uploadRes.ok) throw new Error("Image upload failed");
        const uploadData = await uploadRes.json();
        imageData = uploadData.data;
      }

      const payload = {
        title: form.title,
        slug: form.slug,
        status: form.status,
        price: form.price,
        currency: form.currency,
        seatLimit: form.seat_limit ? Number(form.seat_limit) : null,
        startAt: form.start_at,
        durationMinutes: Number(form.duration_minutes),
        whatsappCommunityLink: form.whatsapp_community_link || null,
        seoTitle: form.seo_title || null,
        seoDescription: form.seo_description || null,
        seoKeywords: form.seo_keywords
          ? form.seo_keywords.split(",").map((k) => k.trim())
          : [],
        theme: form.theme,
        ...(imageData && { image: imageData }),
      };

      if (editingWebinar) {
        const res = await fetch(`/api/admin/webinars/${editingWebinar.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok)
          throw new Error(data.message || "Failed to update webinar");
        toast.success("Webinar updated successfully!");
      } else {
        if (!form.image) {
          toast.error("Please upload a webinar image");
          setFormLoading(false);
          return;
        }
        const res = await fetch("/api/admin/webinars", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok)
          throw new Error(data.message || "Failed to create webinar");
        toast.success("Webinar created successfully!");
      }

      closeModal();
      fetchWebinars();
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setFormLoading(false);
    }
  }

  function openEdit(webinar) {
    let existingImageUrl = null;
    try {
      const img =
        typeof webinar.image === "string"
          ? JSON.parse(webinar.image)
          : webinar.image;
      if (img?.imageUrl) existingImageUrl = img.imageUrl;
    } catch {}
    setEditingWebinar(webinar);
    setImagePreview(existingImageUrl);
    setForm({
      image: null,
      title: webinar.title || "",
      slug: webinar.slug || "",
      status: webinar.status || "DRAFT",
      price: webinar.price || "",
      currency: webinar.currency || "INR",
      seat_limit: webinar.seatLimit ?? "",
      start_at: webinar.startAt
        ? new Date(webinar.startAt).toISOString().slice(0, 16)
        : "",
      duration_minutes: webinar.durationMinutes || "",
      whatsapp_community_link: webinar.whatsappCommunityLink || "",
      seo_title: webinar.seoTitle || "",
      seo_description: webinar.seoDescription || "",
      seo_keywords: Array.isArray(webinar.seoKeywords)
        ? webinar.seoKeywords.join(", ")
        : "",
      theme: webinar.theme?.toUpperCase() || "PINK",
    });
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingWebinar(null);
    setForm(emptyForm);
    setImagePreview(null);
  }

  const statusConfig = {
    PUBLISHED: {
      cls: "bg-emerald-100 text-emerald-700 border-emerald-200",
      dot: "bg-emerald-500",
    },
    DRAFT: {
      cls: "bg-amber-100 text-amber-700 border-amber-200",
      dot: "bg-amber-500",
    },
    COMPLETED: {
      cls: "bg-violet-100 text-violet-700 border-violet-200",
      dot: "bg-violet-500",
    },
    ARCHIVED: {
      cls: "bg-slate-100 text-slate-600 border-slate-200",
      dot: "bg-slate-400",
    },
  };

  return (
    <>
      <div className="h-full overflow-y-auto bg-white mt-4 rounded-2xl shadow-lg">
        <div className="min-h-full p-4 pb-28 sm:p-6 lg:p-8 lg:pb-8 max-w-[1600px] mx-auto">
          {/* HEADER */}
          <div className="mb-6 flex gap-4 items-center justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-500">
                <Video className="h-3.5 w-3.5" /> Learning sessions
              </div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                Webinars
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-br from-gray-900 to-gray-950 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-950/15 transition hover:-translate-y-0.5 hover:bg-[#1a3070] active:translate-y-0"
            >
              <Plus className="h-4 w-4" /> New Webinar
            </button>
          </div>

          {/* CARDS GRID */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {loading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-100"
                >
                  <div className="h-48 bg-slate-200" />
                  <div className="p-4 space-y-3">
                    <div className="h-5 w-3/4 rounded-lg bg-slate-200" />
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-14 rounded-xl bg-slate-100" />
                      <div className="h-14 rounded-xl bg-slate-100" />
                    </div>
                    <div className="h-10 rounded-xl bg-slate-200" />
                  </div>
                </div>
              ))
            ) : error ? (
              <div className="col-span-full flex min-h-[400px] flex-col items-center justify-center gap-3 text-center">
                <img
                  src="/siteimages/error.png"
                  alt="Error"
                  className="h-32 opacity-70"
                />
                <p className="text-base font-semibold text-slate-700">
                  Something went wrong
                </p>
                <p className="text-sm text-slate-500">
                  We couldn&apos;t load the webinars.
                </p>
                <button
                  onClick={fetchWebinars}
                  className="mt-2 rounded-xl bg-[#0f1f4b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1a3070] transition"
                >
                  Retry
                </button>
              </div>
            ) : webinars.length === 0 ? (
              <div className="col-span-full flex min-h-[400px] flex-col items-center justify-center gap-3 text-center">
                <img
                  src="/siteimages/nowebinar.png"
                  alt="No webinars"
                  className="h-40 opacity-70"
                />
                <p className="text-base font-semibold text-slate-700">
                  No Webinars Yet
                </p>
                <p className="text-sm text-slate-500">
                  Create your first webinar to get started.
                </p>
                <button
                  onClick={() => setShowModal(true)}
                  className="mt-2 inline-flex items-center gap-2 rounded-xl bg-[#0f1f4b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1a3070] transition"
                >
                  <Plus className="h-4 w-4" /> New Webinar
                </button>
              </div>
            ) : (
              webinars.map((webinar) => {
                const sc = statusConfig[webinar.status] || statusConfig.DRAFT;
                let imageUrl = "/siteimages/1.png";
                try {
                  const img =
                    typeof webinar.image === "string"
                      ? JSON.parse(webinar.image)
                      : webinar.image;
                  if (img?.imageUrl) imageUrl = img.imageUrl;
                } catch {}

                const startDate = new Date(webinar.startAt);
                const isCompleted = webinar.status === "COMPLETED";

                return (
                  <div
                    key={webinar.id}
                    role="link"
                    tabIndex={webinar.slug ? 0 : undefined}
                    onClick={() => {
                      if (webinar.slug)
                        router.push(`/webinars/${webinar.slug}`);
                    }}
                    onKeyDown={(event) => {
                      if (
                        webinar.slug &&
                        (event.key === "Enter" || event.key === " ")
                      ) {
                        event.preventDefault();
                        router.push(`/webinars/${webinar.slug}`);
                      }
                    }}
                    className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/80 ${isCompleted ? "opacity-75" : ""}`}
                  >
                    {/* Thumbnail */}
                    <div className="relative h-44 overflow-hidden bg-slate-100 shrink-0">
                      <img
                        src={imageUrl}
                        alt={webinar.title}
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${isCompleted ? "grayscale" : ""}`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                      <div className="absolute top-3 left-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${sc.cls}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${sc.dot}`}
                          />
                          {webinar.status}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className="rounded-full bg-black/60 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
                          {webinar.price
                            ? `${webinar.currency} ${webinar.price}`
                            : "Free"}
                        </span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <h2 className="line-clamp-2 text-sm font-bold leading-snug text-white">
                          {webinar.title}
                        </h2>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="flex flex-1 flex-col p-4 gap-3">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-100 px-3 py-2.5">
                          <CalendarDays className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                          <div className="min-w-0">
                            <p className="text-[10px] text-slate-400 font-medium">
                              Date
                            </p>
                            <p className="truncate text-xs font-semibold text-slate-700">
                              {startDate.toLocaleDateString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-100 px-3 py-2.5">
                          <Clock3 className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                          <div className="min-w-0">
                            <p className="text-[10px] text-slate-400 font-medium">
                              Time
                            </p>
                            <p className="text-xs font-semibold text-slate-700">
                              {startDate.toLocaleTimeString("en-IN", {
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: true,
                              })}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-xl bg-indigo-50 border border-indigo-100 px-3 py-2.5">
                        <div className="flex items-center gap-2">
                          <Users className="h-3.5 w-3.5 text-indigo-500" />
                          <span className="text-xs font-semibold text-indigo-700">
                            {webinar.seatLimit
                              ? `${webinar.seatLimit} seats`
                              : "Unlimited"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Timer className="h-3.5 w-3.5 text-indigo-400" />
                          <span className="text-xs font-medium text-indigo-600">
                            {webinar.durationMinutes} min
                          </span>
                        </div>
                      </div>

                      <div className="mt-auto flex gap-2">
                        <Link
                          href={`/admin/webinar/${webinar.id}`}
                          onClick={(event) => event.stopPropagation()}
                          className="flex flex-1 items-center justify-center rounded-xl bg-linear-to-br from-mist-900 to-mist-700 py-2.5 text-xs font-bold text-white transition hover:bg-[#1a3070]"
                        >
                          Manage Content
                        </Link>
                        <button
                          onClick={(event) => {
                            event.stopPropagation();
                            openEdit(webinar);
                          }}
                          className="flex items-center justify-center rounded-xl border border-slate-200 bg-linear-to-br from-slate-50 to-slate-100 px-3 py-2.5 text-slate-600 transition hover:bg-slate-100 hover:border-slate-300"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <WebinarFormModal
          editingWebinar={editingWebinar}
          form={form}
          formLoading={formLoading}
          imagePreview={imagePreview}
          onClose={closeModal}
          onSubmit={handleSubmit}
          onChange={handleChange}
          onImageChange={handleImageChange}
          onImageRemove={() => {
            setImagePreview(null);
            setForm((p) => ({ ...p, image: null }));
          }}
        />
      )}
    </>
  );
}
