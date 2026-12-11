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
  Search,
  ChevronDown,
  FileText,
  Globe2,
  Clock3,
} from "lucide-react";

const inputCls =
  "h-11 w-full rounded-lg border border-[#e2e5df] bg-white px-3.5 text-[13px] text-[#26332c] placeholder:text-[#a4aaa2] outline-none transition-all duration-200 focus:border-[#718675] focus:ring-2 focus:ring-[#718675]/10";

const selectCls =
  "h-11 w-full appearance-none rounded-lg border border-[#e2e5df] bg-white px-3.5 pr-10 text-[13px] text-[#26332c] outline-none transition-all focus:border-[#718675] focus:ring-2 focus:ring-[#718675]/10";

function Field({ label, hint, children }) {
  return (
    <div className="min-w-0 space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-[12px] font-semibold text-[#515b52]">
          {label}
        </label>
        {hint && <span className="text-[10px] text-[#9a9f97]">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf1eb] text-[#536c58]">
        <Icon size={17} strokeWidth={1.7} />
      </div>
      <div>
        <h3 className="text-[13px] font-bold text-[#26332c]">{title}</h3>
        {description && (
          <p className="mt-0.5 text-[11px] text-[#969d94]">{description}</p>
        )}
      </div>
    </div>
  );
}

function SelectWrapper({ children }) {
  return (
    <div className="relative">
      {children}
      <ChevronDown
        size={15}
        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#929a91]"
      />
    </div>
  );
}

function FormSection({ children, className = "" }) {
  return (
    <section
      className={`min-w-0 rounded-xl border border-[#e9ebe6] bg-white p-5 sm:p-6 ${className}`}
    >
      {children}
    </section>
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
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-blue-950/50 p-0 backdrop-blur-[3px] sm:p-5 lg:p-8">
      {/* Modal */}
      <div className="relative flex h-full max-h-full w-full flex-col overflow-hidden bg-gray-50 shadow-2xl sm:h-auto sm:max-h-[92vh]  sm:rounded-2xl">
        {/* Header */}
        <header className="flex shrink-0 items-center justify-between border-b border-[#e9ebe6] bg-white px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-950 text-white">
              <CalendarDays size={19} strokeWidth={1.7} />
            </div>

            <div>
              <h2 className="text-[16px] font-bold tracking-tight text-[#26332c]">
                {editingWebinar ? "Edit webinar" : "Create webinar"}
              </h2>
              <p className="mt-0.5 text-[11px] text-[#929990]">
                {editingWebinar
                  ? "Manage and update your webinar information"
                  : "Configure your webinar details and publish it"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e9ebe6] text-[#737c73] transition hover:bg-[#f3f5f1] hover:text-[#26332c]"
          >
            <X size={17} />
          </button>
        </header>

        {/* Form Body */}
        <div className="min-h-0 flex-1 overflow-y-auto">
          <form
            id="webinar-form"
            onSubmit={onSubmit}
            className=" space-y-5 p-4 sm:p-6 lg:p-7"
          >
            {/* Thumbnail + Basic Info */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[0.85fr_1.5fr]">
              <FormSection>
                <SectionHeading
                  icon={ImageIcon}
                  title="Cover image"
                  description="Upload your webinar thumbnail"
                />

                {imagePreview ? (
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#e6e9e3] bg-[#f1f2ed]">
                    <img
                      src={imagePreview}
                      alt="Webinar thumbnail preview"
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/65 to-transparent p-3 pt-10">
                      <span className="text-[11px] font-medium text-white">
                        Thumbnail uploaded
                      </span>
                      <button
                        type="button"
                        onClick={onImageRemove}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 text-white backdrop-blur-md transition hover:bg-red-500"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <label
                    htmlFor="webinar-image"
                    className="group flex aspect-[4/3] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#cbd3c8] bg-[#f8faf6] px-4 text-center transition hover:border-[#718675] hover:bg-[#f1f5ef]"
                  >
                    <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf0e8] text-[#617a65] transition group-hover:scale-105">
                      <Upload size={21} />
                    </span>

                    <span className="text-[12px] font-semibold text-[#34483a]">
                      Upload thumbnail
                    </span>

                    <span className="mt-1 text-[10px] text-[#969d94]">
                      Click to browse your files
                    </span>

                    <span className="mt-4 rounded-md bg-white px-2.5 py-1 text-[9px] font-medium text-[#899188]">
                      WEBP · MAX 1MB
                    </span>

                    <input
                      id="webinar-image"
                      type="file"
                      accept="image/webp"
                      onChange={onImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </FormSection>

              <FormSection>
                <SectionHeading
                  icon={Type}
                  title="Basic information"
                  description="Give your webinar its identity"
                />

                <div className="space-y-4">
                  <Field label="Webinar title">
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

                  <Field label="URL slug" hint="Auto-generated">
                    <div className="relative">
                      <Link2
                        size={15}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a0a79e]"
                      />
                      <input
                        name="slug"
                        type="text"
                        placeholder="webinar-slug-url"
                        value={form.slug}
                        onChange={onChange}
                        required
                        className={`${inputCls} pl-10`}
                      />
                    </div>
                  </Field>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Publication status">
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

                    <Field label="Seat limit" hint="Optional">
                      <div className="relative">
                        <Users
                          size={15}
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a0a79e]"
                        />
                        <input
                          name="seat_limit"
                          type="number"
                          min="1"
                          placeholder="Unlimited"
                          value={form.seat_limit}
                          onChange={onChange}
                          className={`${inputCls} pl-10`}
                        />
                      </div>
                    </Field>
                  </div>
                </div>
              </FormSection>
            </div>

            {/* Pricing + Schedule */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <FormSection>
                <SectionHeading
                  icon={DollarSign}
                  title="Pricing"
                  description="Configure registration fees"
                />

                <div className="space-y-4">
                  <Field label="Payment currency">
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

                  <Field label="Registration price">
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] font-semibold text-[#68776a]">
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
                        className={`${inputCls} pl-9`}
                      />
                    </div>
                  </Field>
                </div>
              </FormSection>

              <FormSection>
                <SectionHeading
                  icon={CalendarDays}
                  title="Schedule"
                  description="Set when your webinar begins"
                />

                <div className="space-y-4">
                  <Field label="Start date and time">
                    <div className="relative">
                      <Clock3
                        size={15}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a0a79e]"
                      />
                      <input
                        name="start_at"
                        type="datetime-local"
                        value={form.start_at}
                        onChange={onChange}
                        required
                        className={`${inputCls} pl-10`}
                      />
                    </div>
                  </Field>
                </div>
              </FormSection>
            </div>

            {/* SEO */}
            <FormSection>
              <SectionHeading
                icon={Search}
                title="Search engine optimization"
                description="Improve how your webinar appears in search results"
              />

              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="SEO page title" hint="Optional">
                    <input
                      name="seo_title"
                      type="text"
                      placeholder="Page title for search engines"
                      value={form.seo_title}
                      onChange={onChange}
                      className={inputCls}
                    />
                  </Field>

                  <Field label="SEO keywords" hint="Comma separated">
                    <div className="relative">
                      <Tag
                        size={15}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a0a79e]"
                      />
                      <input
                        name="seo_keywords"
                        type="text"
                        placeholder="react, nextjs, webinar"
                        value={form.seo_keywords}
                        onChange={onChange}
                        className={`${inputCls} pl-10`}
                      />
                    </div>
                  </Field>
                </div>

                <Field label="SEO description" hint="Optional">
                  <textarea
                    name="seo_description"
                    placeholder="Write a short description for search engine results..."
                    value={form.seo_description}
                    onChange={onChange}
                    rows={3}
                    className="w-full resize-none rounded-lg border border-[#e2e5df] bg-white px-3.5 py-3 text-[13px] text-[#26332c] placeholder:text-[#a4aaa2] outline-none transition focus:border-[#718675] focus:ring-2 focus:ring-[#718675]/10"
                  />
                </Field>
              </div>
            </FormSection>
          </form>
        </div>

        {/* Footer */}
        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-[#e9ebe6] bg-white px-5 py-4 sm:px-7">
          <p className="hidden text-[11px] text-[#9ba197] sm:block">
            <Globe2 size={13} className="mr-1.5 inline-block" />
            Webinar management
          </p>

          <div className="ml-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-lg border border-[#e2e5df] bg-white px-5 text-[12px] font-semibold text-[#566056] transition hover:bg-[#f5f6f3]"
            >
              Cancel
            </button>

            <button
              type="submit"
              form="webinar-form"
              disabled={formLoading}
              className="h-10 rounded-lg bg-blue-950 px-5 text-[12px] font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {formLoading
                ? editingWebinar
                  ? "Saving..."
                  : "Creating..."
                : editingWebinar
                  ? "Save changes"
                  : "Create webinar"}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
