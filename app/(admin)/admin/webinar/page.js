"use client";

import { useState, useEffect } from "react";
import { CalendarDays, Users, Plus, X, Clock3, Upload, Pencil, Edit } from "lucide-react";
import Link from "next/link";
import { toast } from "react-toastify";

export default function WebinarPage() {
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
    } catch (error) {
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
      // Step 1: Upload image if a new file was selected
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
        ...(imageData && { image: imageData }),
      };

      if (editingWebinar) {
        // Step 2a: Update existing webinar
        const res = await fetch(`/api/admin/webinars/${editingWebinar.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to update webinar");
        toast.success("Webinar updated successfully!");
      } else {
        // Step 2b: Create new webinar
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
        if (!res.ok) throw new Error(data.message || "Failed to create webinar");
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
      const img = typeof webinar.image === "string" ? JSON.parse(webinar.image) : webinar.image;
      if (img?.imageUrl) existingImageUrl = img.imageUrl;
    } catch { }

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
      start_at: webinar.startAt ? new Date(webinar.startAt).toISOString().slice(0, 16) : "",
      duration_minutes: webinar.durationMinutes || "",
      whatsapp_community_link: webinar.whatsappCommunityLink || "",
      seo_title: webinar.seoTitle || "",
      seo_description: webinar.seoDescription || "",
      seo_keywords: Array.isArray(webinar.seoKeywords) ? webinar.seoKeywords.join(", ") : "",
    });
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingWebinar(null);
    setForm(emptyForm);
    setImagePreview(null);
  }

  return (
    <>
      <div className="h-full overflow-y-auto">
      <div className="bg-gray-50 p-4 sm:p-6 lg:p-8 pb-28">

        {/* PAGE HEADER */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Webinars</h1>
              <p className="mt-1 text-sm text-gray-500">Manage your webinars and track student registrations.</p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center justify-center gap-2 bg-black text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-800 transition"
            >
              <Plus className="w-4 h-4" />
              Add Webinar
            </button>
          </div>
        </div>

        {/* WEBINAR CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm animate-pulse">
                <div className="h-52 bg-gray-200"></div>
                <div className="p-5 space-y-4">
                  <div className="h-10 bg-gray-200 rounded-xl"></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-12 bg-gray-200 rounded-lg"></div>
                    <div className="h-12 bg-gray-200 rounded-lg"></div>
                  </div>
                  <div className="h-11 bg-gray-200 rounded-xl"></div>
                </div>
              </div>
            ))
          ) : error ? (
            <div className="col-span-full min-h-[500px] flex flex-col items-center justify-center text-center">
              <img src="/siteimages/error.png"></img>
              <h3 className="text-lg font-semibold text-gray-900">Something went wrong</h3>
              <p className="mt-1 text-sm text-gray-500">We couldn't load the webinars. Please try again.</p>
              <button onClick={fetchWebinars} className="mt-5 px-5 py-2.5 rounded-lg bg-black text-white text-sm font-semibold hover:bg-gray-800 transition">
                Retry
              </button>
            </div>
          ) : webinars.length === 0 ? (
            <div className="col-span-full min-h-[500px] flex flex-col items-center justify-center text-center">
              <img className="w-75 h-75 opacity-70" src="/siteimages/nowebinar.png"></img>
              <h3 className="text-lg font-semibold text-gray-900">No Webinars Found</h3>
              <p className="mt-1 text-sm text-gray-500">You haven't created any webinars yet.</p>
              <button onClick={() => setShowModal(true)} className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-black text-white text-sm font-semibold hover:bg-gray-800 transition">
                <Plus className="w-4 h-4" /> Add Webinar
              </button>
            </div>
          ) : (
            webinars.map((webinar) => {
              const isCompleted = webinar.status === "COMPLETED";
              let imageUrl = "/siteimages/1.png";
              try {
                const imageData = typeof webinar.image === "string" ? JSON.parse(webinar.image) : webinar.image;
                if (imageData?.imageUrl) imageUrl = imageData.imageUrl;
              } catch { }

              return (
                <div key={webinar.id} className={`group bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 ${isCompleted ? "grayscale opacity-80" : ""}`}>
                  <div className="relative h-52 overflow-hidden bg-gray-100">
                    <img src={imageUrl} alt={webinar.title} className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${isCompleted ? "grayscale" : ""}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute top-4 right-4">
                      <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${isCompleted ? "bg-black text-white" : "bg-white text-gray-900"}`}>
                        {webinar.status}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h2 className="text-xl font-bold text-white line-clamp-2">{webinar.title}</h2>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center">
                          <Users className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Students Enrolled</p>
                          <p className="text-sm font-bold text-gray-900">0 Students</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400">Total Seats</p>
                        <p className="text-sm font-semibold text-gray-900">{webinar.seatLimit ?? "∞"}</p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 shrink-0 rounded-lg bg-gray-100 flex items-center justify-center">
                          <CalendarDays className="w-4 h-4 text-gray-600" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-gray-400">Start Date</p>
                          <p className="text-sm font-semibold text-gray-900 truncate">
                            {new Date(webinar.startAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 shrink-0 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Clock3 className="w-4 h-4 text-gray-600" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-gray-400">Start Time</p>
                          <p className="text-sm font-semibold text-gray-900">
                            {new Date(webinar.startAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex gap-2">
                      <Link href={`/admin/webinar/${webinar.id}`} className="flex items-center justify-center flex-1 py-3 rounded-xl text-sm font-semibold bg-black text-white hover:bg-gray-800 transition">
                        View content
                      </Link>
                      <button
                        onClick={() => openEdit(webinar)}
                        className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl text-sm font-semibold border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
                      >
                        <Edit className="w-4 h-4" />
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

      {/* ADD WEBINAR MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeModal}></div>

          <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">

            {/* MODAL HEADER */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{editingWebinar ? "Edit Webinar" : "Add Webinar"}</h2>
                <p className="text-sm text-gray-500 mt-1">{editingWebinar ? "Update webinar details" : "Create a new webinar"}</p>
              </div>
              <button type="button" onClick={closeModal} className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Webinar Image</label>

                {imagePreview ? (
                  <div className="relative w-full h-48 rounded-xl overflow-hidden border border-gray-200">
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => { setImagePreview(null); setForm((prev) => ({ ...prev, image: null })); }}
                      className="absolute top-2 right-2 w-8 h-8 bg-black/60 hover:bg-black text-white rounded-full flex items-center justify-center transition"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label htmlFor="webinar-image" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-gray-500 hover:bg-gray-50 transition">
                    <Upload className="w-7 h-7 text-gray-400 mb-2" />
                    <p className="text-sm font-medium text-gray-600">Click to upload image</p>
                    <p className="text-xs text-gray-400 mt-1">Only WEBP • Max 1MB</p>
                    <input id="webinar-image" type="file" accept="image/webp" onChange={handleImageChange} className="hidden" />
                  </label>
                )}
              </div>

              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
                  <input name="title" type="text" placeholder="Webinar title" value={form.title} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Slug</label>
                  <input name="slug" type="text" placeholder="webinar-slug-url" value={form.slug} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                  <select name="status" value={form.status} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition">
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="ARCHIVED">Archived</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Seat Limit</label>
                  <input name="seat_limit" type="number" min="1" placeholder="Max seats" value={form.seat_limit} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition" />
                </div>
              </div>

              {/* Pricing */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Currency</label>
                  <select name="currency" value={form.currency} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition">
                    <option value="INR">INR</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Price</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">₹</span>
                    <input name="price" type="number" min="0" placeholder="0" value={form.price} onChange={handleChange} className="w-full h-11 pl-9 pr-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition" required />
                  </div>
                </div>
              </div>

              {/* Schedule */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Start Date & Time</label>
                  <input name="start_at" type="datetime-local" value={form.start_at} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Duration (minutes)</label>
                  <input name="duration_minutes" type="number" min="1" placeholder="60" value={form.duration_minutes} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition" required />
                </div>
              </div>

              {/* WhatsApp */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">WhatsApp Community Link</label>
                <input name="whatsapp_community_link" type="url" placeholder="https://chat.whatsapp.com/..." value={form.whatsapp_community_link} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition" />
              </div>

              {/* SEO */}
              <div className="space-y-4">
                <p className="text-sm font-bold text-gray-700 border-t pt-4">SEO Settings</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">SEO Title</label>
                    <input name="seo_title" type="text" placeholder="SEO title" value={form.seo_title} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">SEO Keywords <span className="text-xs text-gray-400">(comma separated)</span></label>
                    <input name="seo_keywords" type="text" placeholder="react, nextjs, webinar" value={form.seo_keywords} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">SEO Description</label>
                  <textarea name="seo_description" placeholder="SEO description" value={form.seo_description} onChange={handleChange} rows={3} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition resize-none" />
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex items-center justify-end gap-3 pt-3">
                <button type="button" onClick={closeModal} className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition">
                  Cancel
                </button>
                <button type="submit" disabled={formLoading} className="px-5 py-2.5 rounded-lg bg-black text-white text-sm font-semibold hover:bg-gray-800 disabled:opacity-50 transition">
                  {formLoading ? (editingWebinar ? "Saving..." : "Creating...") : (editingWebinar ? "Save Changes" : "Add Webinar")}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}
