"use client";

import {
  X,
  Upload,
  ImageIcon,
  Type,
  Link2,
  Tag,
  Users,
  DollarSign,
  CalendarDays,
  Clock3,
  MessageCircle,
  Search,
  ChevronDown,
} from "lucide-react";
import ThemeSelector from "@/components/admin/ThemeSelector";

const inputCls =
  "w-full h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400/20 transition";

const selectCls =
  "w-full h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400/20 transition appearance-none cursor-pointer";

function Field({ label, hint, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-500">{label}</label>
        {hint && <span className="text-xs text-slate-400">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  color = "text-indigo-500",
  bg = "bg-indigo-50",
}) {
  return (
    <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-lg ${bg}`}
      >
        <Icon className={`h-3.5 w-3.5 ${color}`} />
      </span>
      <p className="text-xs font-bold uppercase tracking-widest text-slate-700">
        {title}
      </p>
    </div>
  );
}

function SelectWrapper({ children }) {
  return (
    <div className="relative">
      {children}
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
    </div>
  );
}

export default function WebinarFormModal({
  editingWebinar,
  form,
  formLoading,
  imagePreview,
  onClose,
  onSubmit,
  onChange,
  onImageChange,
  onImageRemove,
}) {
  return (
    <div className="fixed inset-0 z-[999] flex items-end justify-center sm:items-center p-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Sheet */}
      <div className="relative flex flex-col w-full max-w-7xl max-h-[92vh] rounded-t-3xl sm:rounded-2xl bg-white shadow-2xl overflow-hidden m-auto">
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between bg-linear-to-r from-blue-950 to-indigo-950 px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 border border-white/15">
              <CalendarDays className="h-4 w-4 text-white" />
            </span>
            <div>
              <h2 className="text-base font-bold text-white leading-tight">
                {editingWebinar ? "Edit Webinar" : "Create New Webinar"}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {editingWebinar
                  ? "Update the webinar details below"
                  : "Fill in the details to schedule a webinar"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto">
          <form id="webinar-form" onSubmit={onSubmit} className="p-6 space-y-7">
            {/* ── THUMBNAIL ── */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="space-y-3 flex-1">
                <SectionHeading icon={ImageIcon} title="Thumbnail" />
                {imagePreview ? (
                  <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <button
                      type="button"
                      onClick={onImageRemove}
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-red-600 transition"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                    <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      Thumbnail uploaded
                    </span>
                  </div>
                ) : (
                  <label
                    htmlFor="webinar-image"
                    className="group flex h-48 w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 transition hover:border-indigo-400 hover:bg-indigo-50/50"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 group-hover:bg-indigo-100 transition">
                      <Upload className="h-5 w-5 text-slate-400 group-hover:text-indigo-500 transition" />
                    </span>
                    <div className="text-center">
                      <p className="text-sm font-semibold text-slate-600 group-hover:text-indigo-600 transition">
                        Click to upload thumbnail
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        WEBP only · Max 1MB
                      </p>
                    </div>
                    <input
                      id="webinar-image"
                      type="file"
                      accept="image/webp"
                      onChange={onImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* ── BASIC INFO ── */}
              <div className="space-y-4 flex-1">
                <SectionHeading icon={Type} title="Basic Info" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Title">
                    <input
                      name="title"
                      type="text"
                      placeholder="e.g. Master React in 60 Days"
                      value={form.title}
                      onChange={onChange}
                      required
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Slug" hint="Auto-generated">
                    <div className="relative">
                      <Link2 className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        name="slug"
                        type="text"
                        placeholder="webinar-slug-url"
                        value={form.slug}
                        onChange={onChange}
                        required
                        className={`${inputCls} pl-9`}
                      />
                    </div>
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Status">
                    <SelectWrapper>
                      <select
                        name="status"
                        value={form.status}
                        onChange={onChange}
                        className={selectCls}
                      >
                        <option value="DRAFT">Draft</option>
                        <option value="PUBLISHED">Published</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="ARCHIVED">Archived</option>
                      </select>
                    </SelectWrapper>
                  </Field>
                  <Field label="Seat Limit" hint="Optional">
                    <div className="relative">
                      <Users className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        name="seat_limit"
                        type="number"
                        min="1"
                        placeholder="Unlimited"
                        value={form.seat_limit}
                        onChange={onChange}
                        className={`${inputCls} pl-9`}
                      />
                    </div>
                  </Field>
                </div>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row gap-4">
              {/* ── PRICING ── */}
              <div className="space-y-4 flex-1">
                <SectionHeading
                  icon={DollarSign}
                  title="Pricing"
                  color="text-emerald-600"
                  bg="bg-emerald-50"
                />
                <div className="grid grid-cols-1 gap-4 ">
                  <Field label="Currency">
                    <SelectWrapper>
                      <select
                        name="currency"
                        value={form.currency}
                        onChange={onChange}
                        className={selectCls}
                      >
                        <option value="INR">🇮🇳 INR — Indian Rupee</option>
                        <option value="USD">🇺🇸 USD — US Dollar</option>
                        <option value="EUR">🇪🇺 EUR — Euro</option>
                      </select>
                    </SelectWrapper>
                  </Field>
                  <Field label="Price">
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
                        {form.currency === "INR"
                          ? "₹"
                          : form.currency === "USD"
                            ? "$"
                            : "€"}
                      </span>
                      <input
                        name="price"
                        type="number"
                        min="0"
                        placeholder="0"
                        value={form.price}
                        onChange={onChange}
                        required
                        className={`${inputCls} pl-8`}
                      />
                    </div>
                  </Field>
                </div>
              </div>

              {/* ── SCHEDULE ── */}
              <div className="space-y-4 flex-1">
                <SectionHeading
                  icon={CalendarDays}
                  title="Schedule"
                  color="text-violet-600"
                  bg="bg-violet-50"
                />
                <div className="grid grid-cols-1 gap-4 ">
                  <Field label="Start Date & Time">
                    <input
                      name="start_at"
                      type="datetime-local"
                      value={form.start_at}
                      onChange={onChange}
                      required
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Duration" hint="in minutes">
                    <div className="relative">
                      <Clock3 className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        name="duration_minutes"
                        type="number"
                        min="1"
                        placeholder="60"
                        value={form.duration_minutes}
                        onChange={onChange}
                        required
                        className={`${inputCls} pl-9`}
                      />
                    </div>
                  </Field>
                </div>
              </div>

              {/* ── COMMUNITY ── */}
              <div className="space-y-4 flex-1">
                <SectionHeading
                  icon={MessageCircle}
                  title="Community"
                  color="text-green-600"
                  bg="bg-green-50"
                />
                <Field label="WhatsApp Community Link" hint="Optional">
                  <div className="relative">
                    <MessageCircle className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      name="whatsapp_community_link"
                      type="url"
                      placeholder="https://chat.whatsapp.com/..."
                      value={form.whatsapp_community_link}
                      onChange={onChange}
                      className={`${inputCls} pl-9`}
                    />
                  </div>
                </Field>
              </div>
            </div>

            <ThemeSelector
              value={form.theme}
              onChange={(theme) =>
                onChange({ target: { name: "theme", value: theme } })
              }
            />

            {/* ── SEO ── */}
            <div className="space-y-4">
              <SectionHeading
                icon={Search}
                title="SEO Settings"
                color="text-orange-500"
                bg="bg-orange-50"
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="SEO Title" hint="Optional">
                  <input
                    name="seo_title"
                    type="text"
                    placeholder="Page title for search engines"
                    value={form.seo_title}
                    onChange={onChange}
                    className={inputCls}
                  />
                </Field>
                <Field label="SEO Keywords" hint="Comma separated">
                  <div className="relative">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      name="seo_keywords"
                      type="text"
                      placeholder="react, nextjs, webinar"
                      value={form.seo_keywords}
                      onChange={onChange}
                      className={`${inputCls} pl-9`}
                    />
                  </div>
                </Field>
              </div>
              <Field label="SEO Description" hint="Optional">
                <textarea
                  name="seo_description"
                  placeholder="Brief description for search engine results..."
                  value={form.seo_description}
                  onChange={onChange}
                  rows={3}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400/20 transition resize-none"
                />
              </Field>
            </div>
          </form>
        </div>

        {/* Fixed modal footer — this sits outside the scrollable body. */}
        <div className="shrink-0 flex items-center justify-end gap-3 border-t border-slate-100 bg-white px-6 py-4 shadow-[0_-8px_20px_rgba(15,31,75,0.06)]">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="webinar-form"
            disabled={formLoading}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-blue-900 to-blue-950 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-900/20 hover:opacity-90 disabled:opacity-50 transition"
          >
            {formLoading
              ? editingWebinar
                ? "Saving..."
                : "Creating..."
              : editingWebinar
                ? "Save Changes"
                : "Create Webinar"}
          </button>
        </div>
      </div>
    </div>
  );
}
