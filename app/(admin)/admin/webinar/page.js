"use client";

import { useState, useEffect } from "react";
import {
  CalendarDays,
  Users,
  Plus,
  Clock3,
  Edit,
  Video,
  ArrowUpRight,
  MessageSquareText,
  Currency,
  MoreVertical,
  LayoutTemplate,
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
  const [showArchived, setShowArchived] = useState(false);
  const [editingWebinar, setEditingWebinar] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(null);

  const emptyForm = {
    image: null,
    title: "",
    slug: "",
    status: "DRAFT",
    price: "999",
    currency: "INR",
    seat_limit: "",
    start_at: "",
    seo_title: "",
    seo_description: "",
    seo_keywords: "",
    theme: "DEFAULT",
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetchWebinars();
  }, []);

  async function fetchWebinars() {
    try {
      setLoading(true);
      setError("");
      const response = await fetch("/api/admin/webinars?limit=100");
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
      price:
        webinar.price ||
        (webinar.title?.toLowerCase().includes("fast whitening") ? "999" : ""),
      currency: webinar.currency || "INR",
      seat_limit: webinar.seatLimit ?? "",
      start_at: webinar.startAt
        ? new Date(webinar.startAt).toISOString().slice(0, 16)
        : "",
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
  const visibleWebinars = webinars.filter((webinar) =>
    showArchived
      ? webinar.status === "ARCHIVED"
      : webinar.status !== "ARCHIVED",
  );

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
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-950 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-[#173d31]/15 transition hover:-translate-y-0.5 hover:bg-blue-900 active:translate-y-0"
            >
              <Plus className="h-4 w-4" /> New Webinar
            </button>
          </div>

          <div
            className="mb-5 flex gap-2"
            role="tablist"
            aria-label="Webinar status filter"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!showArchived}
              onClick={() => setShowArchived(false)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${!showArchived ? "bg-blue-950 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}
            >
              Webinars
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showArchived}
              onClick={() => setShowArchived(true)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${showArchived ? "bg-blue-950 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}
            >
              Archived (
              {
                webinars.filter((webinar) => webinar.status === "ARCHIVED")
                  .length
              }
              )
            </button>
          </div>

          {/* CARDS GRID */}
          <div className="">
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
            ) : visibleWebinars.length === 0 ? (
              <div className="col-span-full flex min-h-[400px] flex-col items-center justify-center gap-3 text-center">
                <p className="text-base font-semibold text-slate-700">
                  {showArchived ? "No Archived Webinars" : "No Webinars Yet"}
                </p>
                <p className="text-sm text-slate-500">
                  {showArchived
                    ? "Webinars moved to archived status will appear here."
                    : "Create your first webinar to get started."}
                </p>
                {!showArchived && (
                  <button
                    onClick={() => setShowModal(true)}
                    className="mt-2 inline-flex items-center gap-2 rounded-xl bg-[#0f1f4b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1a3070] transition"
                  >
                    <Plus className="h-4 w-4" /> New Webinar
                  </button>
                )}
              </div>
            ) : (
              visibleWebinars.map((webinar) => {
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
                    className={`group  rounded-2xl border border-[#e5e9e1] bg-white transition-all duration-300 hover:border-[#cbd5c8] hover:shadow-[0_12px_32px_rgba(38,51,44,0.07)] mb-4 ${
                      isCompleted ? "opacity-80" : ""
                    }`}
                  >
                    {/* Main card content */}
                    <div className="flex flex-col sm:flex-row">
                      {/* Webinar image */}
                      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-[#eef0e9] sm:aspect-auto sm:w-[220px] lg:w-[250px]">
                        <img
                          src={imageUrl}
                          alt={webinar.title}
                          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                            isCompleted ? "grayscale" : ""
                          }`}
                        />
                        {/* Status badge — top left */}
                        <div className="absolute left-3 top-3">
                          <span
                            className={`inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider shadow-sm ${sc.cls}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${sc.dot}`}
                            />
                            {webinar.status}
                          </span>
                        </div>
                      </div>

                      {/* Webinar details */}
                      <div className="flex min-w-0 flex-1 flex-col p-5 lg:p-6">
                        {/* Header row: label + dropdown */}
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#879382]">
                            Formula by Umaira
                          </p>
                          {/* Actions dropdown */}
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenDropdown(
                                  openDropdown === webinar.id
                                    ? null
                                    : webinar.id,
                                )
                              }
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50"
                            >
                              <MoreVertical
                                size={15}
                                className="text-slate-600"
                              />
                            </button>
                            {openDropdown === webinar.id && (
                              <>
                                <div
                                  className="fixed inset-0 z-10"
                                  onClick={() => setOpenDropdown(null)}
                                />
                                <div className="absolute right-0 top-10 z-20 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      openEdit(webinar);
                                      setOpenDropdown(null);
                                    }}
                                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                  >
                                    <Edit size={14} strokeWidth={1.8} /> Edit
                                  </button>
                                  <Link
                                    href={`/admin/webinar/${webinar.id}`}
                                    onClick={() => setOpenDropdown(null)}
                                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                  >
                                    <LayoutTemplate size={14} /> Manage Content
                                  </Link>
                                  <Link
                                    href={`/admin/webinar/${webinar.id}/registrations`}
                                    onClick={() => setOpenDropdown(null)}
                                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                  >
                                    <Users size={14} /> Registrations
                                  </Link>
                                  <Link
                                    href={`/admin/webinar/${webinar.id}/enquiries`}
                                    onClick={() => setOpenDropdown(null)}
                                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                  >
                                    <MessageSquareText size={14} /> Enquiries
                                  </Link>
                                  <button
                                    type="button"
                                    disabled={!webinar.slug}
                                    onClick={() => {
                                      if (webinar.slug)
                                        window.open(
                                          `/webinars/${webinar.slug}`,
                                          "_blank",
                                          "noopener,noreferrer",
                                        );
                                      setOpenDropdown(null);
                                    }}
                                    className="flex w-full items-center gap-2.5 border-t border-slate-100 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                  >
                                    <ArrowUpRight size={14} /> Preview
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Title */}
                        <div className="mt-3">
                          <h2 className="line-clamp-2 text-lg font-semibold leading-snug tracking-tight text-[#26332c] lg:text-xl">
                            {webinar.title}
                          </h2>
                        </div>

                        <div className="mt-2">
                          <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#81918B]">
                            Webinar reference
                          </p>
                          <p className="mt-0.5 text-xs font-bold tracking-wide text-[#243B38]">
                            #{webinar.id}
                          </p>
                        </div>

                        {/* Schedule details */}
                        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f1f4ee] text-[#536e57]">
                              <CalendarDays size={16} strokeWidth={1.7} />
                            </div>
                            <div>
                              <p className="text-[10px] font-medium text-[#929a91]">
                                Date
                              </p>
                              <p className="text-xs font-semibold text-[#26332c]">
                                {startDate.toLocaleDateString("en-IN", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f1f4ee] text-[#536e57]">
                              <Clock3 size={16} strokeWidth={1.7} />
                            </div>
                            <div>
                              <p className="text-[10px] font-medium text-[#929a91]">
                                Start time
                              </p>
                              <p className="text-xs font-semibold text-[#26332c]">
                                {startDate.toLocaleTimeString("en-IN", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  hour12: true,
                                })}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f1f4ee] text-[#536e57]">
                              <Currency size={16} strokeWidth={1.7} />
                            </div>
                            <div>
                              <p className="text-[10px] font-medium text-[#929a91]">
                                Price
                              </p>
                              <p className="text-xs font-semibold text-[#26332c]">
                                {webinar.price
                                  ? `${webinar.currency} ${webinar.price}`
                                  : "Complimentary"}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f1f4ee] text-[#536e57]">
                              <Users size={16} strokeWidth={1.7} />
                            </div>
                            <div>
                              <p className="text-[10px] font-medium text-[#929a91]">
                                Capacity
                              </p>
                              <p className="text-xs font-semibold text-[#26332c]">
                                {webinar.seatLimit
                                  ? `${webinar.seatLimit} seats`
                                  : "Unlimited"}
                              </p>
                            </div>
                          </div>
                        </div>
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
