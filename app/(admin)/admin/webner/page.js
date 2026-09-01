"use client";

import { useState } from "react";
import {
  CalendarDays,
  Users,
  Plus,
  X,
  Upload,
} from "lucide-react";

export default function WebnerPage() {
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    image: null,
    title: "",
    slug: "",
    status: "DRAFT",
    price: "",
    currency: "INR",
    seat_limit: "",
    start_at: "",
    duration_minutes: "",
    streaming_platform: "",
    meeting_url: "",
    seo_title: "",
    seo_description: "",
    seo_keywords: "",
  });

  // =====================================================
  // DUMMY WEBINAR DATA
  // =====================================================

  const webinars = [
    {
      id: 1,
      name: "Modern Web Development",
      image: "/siteimages/1.png",
      enrolled: 48,
      startDate: "September 05, 2026",
      status: "Upcoming",
    },
    {
      id: 2,
      name: "React & Next.js Masterclass",
      image: "/siteimages/1.png",
      enrolled: 72,
      startDate: "September 10, 2026",
      status: "Upcoming",
    },
    {
      id: 3,
      name: "Full Stack Development",
      image: "/siteimages/1.png",
      enrolled: 65,
      startDate: "August 20, 2026",
      status: "Completed",
    },
    {
      id: 4,
      name: "JavaScript Advanced Concepts",
      image: "/siteimages/1.png",
      enrolled: 54,
      startDate: "August 15, 2026",
      status: "Completed",
    },
    {
      id: 5,
      name: "Node.js & API Development",
      image: "/siteimages/1.png",
      enrolled: 39,
      startDate: "September 18, 2026",
      status: "Upcoming",
    },
    {
      id: 6,
      name: "UI/UX for Developers",
      image: "/siteimages/1.png",
      enrolled: 31,
      startDate: "July 28, 2026",
      status: "Completed",
    },
  ];

  // =====================================================
  // HANDLE FORM CHANGE
  // =====================================================

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // =====================================================
  // HANDLE IMAGE
  // =====================================================

  function handleImageChange(e) {
    const file = e.target.files[0];

    if (!file) return;

    setForm((prev) => ({
      ...prev,
      image: file,
    }));
  }

  // =====================================================
  // HANDLE SUBMIT
  // =====================================================

  function handleSubmit(e) {
    e.preventDefault();

    console.log("Webinar Data:", form);

    // API integration will come here later

    setShowModal(false);

    setForm({
      image: null,
      title: "",
      slug: "",
      status: "DRAFT",
      price: "",
      currency: "INR",
      seat_limit: "",
      start_at: "",
      duration_minutes: "",
      streaming_platform: "",
      meeting_url: "",
      seo_title: "",
      seo_description: "",
      seo_keywords: "",
    });
  }

  // =====================================================
  // CLOSE MODAL
  // =====================================================

  function closeModal() {
    setShowModal(false);

    setForm({
      image: null,
      title: "",
      slug: "",
      status: "DRAFT",
      price: "",
      currency: "INR",
      seat_limit: "",
      start_at: "",
      duration_minutes: "",
      streaming_platform: "",
      meeting_url: "",
      seo_title: "",
      seo_description: "",
      seo_keywords: "",
    });
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">

        {/* =====================================================
            PAGE HEADER
        ====================================================== */}

        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Webinars
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Manage your webinars and track student registrations.
              </p>
            </div>

            {/* Add Webinar Button */}
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center justify-center gap-2
              bg-black text-white px-5 py-2.5 rounded-lg
              text-sm font-semibold hover:bg-gray-800
              transition"
            >
              <Plus className="w-4 h-4" />
              Add Webinar
            </button>

          </div>
        </div>

        {/* =====================================================
            WEBINAR CARDS
        ====================================================== */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-4 gap-6">

          {webinars.map((webinar) => {
            const isCompleted = webinar.status === "Completed";

            return (
              <div
                key={webinar.id}
                className={`group bg-white rounded-2xl overflow-hidden
                  border border-gray-200
                  shadow-sm hover:shadow-lg
                  transition-all duration-300
                  ${isCompleted
                    ? "grayscale opacity-80"
                    : ""
                  }`}
              >

                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-gray-100">

                  <img
                    src={webinar.image}
                    alt={webinar.name}
                    className={`w-full h-full object-cover
                      transition-transform duration-500
                      group-hover:scale-105
                      ${isCompleted
                        ? "grayscale"
                        : ""
                      }`}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                  {/* Status */}
                  <div className="absolute top-4 right-4">
                    <span
                      className={`inline-flex items-center px-3 py-1.5
                        rounded-full text-xs font-semibold
                        ${isCompleted
                          ? "bg-black text-white"
                          : "bg-white text-gray-900"
                        }`}
                    >
                      {webinar.status}
                    </span>
                  </div>

                  {/* Name */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h2 className="text-xl font-bold text-white line-clamp-2">
                      {webinar.name}
                    </h2>
                  </div>

                </div>

                {/* Card Content */}
                <div className="p-5">

                  {/* Students */}
                  <div className="flex items-center gap-3">

                    <div className="w-9 h-9 rounded-lg bg-gray-100
                      flex items-center justify-center">
                      <Users className="w-4 h-4 text-gray-600" />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">
                        Students Enrolled
                      </p>

                      <p className="text-sm font-semibold text-gray-900">
                        {webinar.enrolled} Students
                      </p>
                    </div>

                  </div>

                  <div className="border-t border-gray-100 my-4"></div>

                  {/* Start Date */}
                  <div className="flex items-center gap-3">

                    <div className="w-9 h-9 rounded-lg bg-gray-100
                      flex items-center justify-center">
                      <CalendarDays className="w-4 h-4 text-gray-600" />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">
                        Start Date
                      </p>

                      <p className="text-sm font-semibold text-gray-900">
                        {webinar.startDate}
                      </p>
                    </div>

                  </div>

                  {/* View Button */}
                  <button
                    className="w-full mt-5 py-2.5 rounded-lg
                    text-sm font-semibold bg-black text-white
                    hover:bg-gray-800 transition"
                  >
                    View Webinar
                  </button>

                </div>
              </div>
            );
          })}

        </div>
      </div>

      {/* =====================================================
          ADD WEBINAR MODAL
      ====================================================== */}

      {showModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">

          {/* Background Overlay */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeModal}
          ></div>

          {/* Modal */}
          <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">

            {/* =================================================
                MODAL HEADER
            ================================================== */}

            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Add Webinar
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Create a new webinar
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="w-9 h-9 rounded-lg flex items-center
                justify-center text-gray-500 hover:bg-gray-100
                hover:text-gray-900 transition"
              >
                <X className="w-5 h-5" />
              </button>

            </div>

            {/* =================================================
                FORM
            ================================================== */}

            <form onSubmit={handleSubmit} className="p-6 space-y-5">

              {/* Webinar Image */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Webinar Image</label>
                <label htmlFor="webinar-image" className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-gray-500 hover:bg-gray-50 transition">
                  <Upload className="w-7 h-7 text-gray-400 mb-2" />
                  <p className="text-sm font-medium text-gray-600">{form.image ? form.image.name : "Click to upload image"}</p>
                  <p className="text-xs text-gray-400 mt-1">Only WEBP images under 1mb are allowed</p>
                  <input id="webinar-image" type="file" accept="image/webp" onChange={handleImageChange} className="hidden" required />
                </label>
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
                    <option value="CANCELLED">Cancelled</option>
                    <option value="COMPLETED">Completed</option>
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

              {/* Platform */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Streaming Platform</label>
                  <select name="streaming_platform" value={form.streaming_platform} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition">
                    <option value="">Select platform</option>
                    <option value="Zoom">Zoom</option>
                    <option value="Google Meet">Google Meet</option>
                    <option value="YouTube Live">YouTube Live</option>
                    <option value="Microsoft Teams">Microsoft Teams</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Meeting URL <span className="text-xs text-gray-400">(private)</span></label>
                  <input name="meeting_url" type="url" placeholder="https://meet.google.com/..." value={form.meeting_url} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition" />
                </div>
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

              {/* =================================================
                  ACTION BUTTONS
              ================================================== */}

              <div className="flex items-center justify-end gap-3 pt-3">

                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2.5 rounded-lg
                  border border-gray-300 text-gray-700
                  text-sm font-semibold hover:bg-gray-50
                  transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg
                  bg-black text-white text-sm font-semibold
                  hover:bg-gray-800 transition"
                >
                  Add Webinar
                </button>

              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}