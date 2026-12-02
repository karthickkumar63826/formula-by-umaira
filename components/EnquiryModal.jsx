"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  Check,
  LoaderCircle,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";

const SOURCE_OPTIONS = [
  "Instagram",
  "WhatsApp",
  "Friend / Referral",
  "Google Search",
  "YouTube",
  "Other",
];

const INITIAL_FORM = {
  fullName: "",
  whatsappNumber: "",
  message: "",
  source: "",
};

export default function EnquiryModal({ slug, onClose, themeVariables }) {
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && status !== "submitting") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mounted, onClose, status]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setError("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, webinarSlug: slug }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Submission failed");

      setStatus("success");
    } catch (err) {
      setError(err?.message || "Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 p-4 sm:p-6"
      style={themeVariables}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && status !== "submitting") onClose();
      }}
    >
      <div
        className="relative flex w-full rounded-3xl  max-w-[500px] flex-col overflow-hidden border border-[var(--webinar-border)] bg-[var(--webinar-surface)] shadow-[0_24px_80px_rgba(0,0,0,0.22)] sm:max-h-[calc(100vh-48px)]"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          disabled={status === "submitting"}
          aria-label="Close enquiry form"
          className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-md text-[var(--webinar-muted-text)] transition-colors hover:bg-[var(--webinar-surface-alt)] hover:text-[var(--webinar-text)] disabled:pointer-events-none disabled:opacity-40"
        >
          <X className="h-4 w-4" />
        </button>

        {status === "success" ? (
          <div className="px-6 py-12 text-center sm:px-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-white">
              <Check className="h-7 w-7" strokeWidth={2.5} />
            </div>

            <h2
              id="enquiry-title"
              className="mt-6 text-[25px] font-semibold tracking-[-0.025em] text-[var(--webinar-text)]"
            >
              Enquiry received
            </h2>

            <p className="mx-auto mt-3 max-w-[360px] text-sm leading-6 text-[var(--webinar-muted-text)]">
              Thank you for reaching out. We&apos;ll get back to you on WhatsApp
              shortly.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-7 rounded-lg bg-[var(--webinar-secondary)] px-7 py-3 text-sm font-semibold text-gray-950 transition hover:opacity-90 shadow-[3px_3px_0_var(--webinar-primary)]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
            <div className="shrink-0 border-b border-[var(--webinar-border)] px-5 py-6 pr-14 sm:px-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--webinar-primary)]">
                Have a question?
              </p>

              <h2
                id="enquiry-title"
                className="mt-1.5 text-[24px] font-semibold tracking-[-0.03em] text-[var(--webinar-text)]"
              >
                Send an enquiry
              </h2>

              <p className="mt-1.5 text-sm leading-5 text-[var(--webinar-muted-text)]">
                Fill in your details and we&apos;ll reach out to you on
                WhatsApp.
              </p>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="enq-fullName"
                    className="mb-2 block text-[15px] font-medium text-[var(--webinar-text)]"
                  >
                    Full name
                  </label>
                  <input
                    id="enq-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    maxLength={150}
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className="h-12 w-full rounded-xl border border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-3.5 text-sm text-[var(--webinar-text)] outline-none transition placeholder:text-[var(--webinar-muted-text)] focus:border-[var(--webinar-secondary)] focus:ring-2 focus:ring-[var(--webinar-secondary)]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enq-whatsappNumber"
                    className="mb-2 block text-[15px] font-medium text-[var(--webinar-text)]"
                  >
                    WhatsApp number
                  </label>
                  <div className="flex">
                    <div className="flex h-12 items-center rounded-l-xl border border-r-0 border-[var(--webinar-border)] bg-[var(--webinar-surface-alt)] px-3.5 text-sm font-medium text-[var(--webinar-muted-text)]">
                      +91
                    </div>
                    <input
                      id="enq-whatsappNumber"
                      name="whatsappNumber"
                      type="tel"
                      required
                      value={form.whatsappNumber}
                      onChange={handleChange}
                      maxLength={20}
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="98765 43210"
                      className="h-12 min-w-0 flex-1 rounded-r-xl border border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-3.5 text-sm text-[var(--webinar-text)] outline-none transition placeholder:text-[var(--webinar-muted-text)] focus:border-[var(--webinar-secondary)] focus:ring-2 focus:ring-[var(--webinar-secondary)]/10"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enq-message"
                    className="mb-2 block text-[15px] font-medium text-[var(--webinar-text)]"
                  >
                    Your question or message
                  </label>
                  <textarea
                    id="enq-message"
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    maxLength={2000}
                    rows={4}
                    placeholder="What would you like to know?"
                    className="w-full resize-none rounded-xl border border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-3.5 py-3 text-sm text-[var(--webinar-text)] outline-none transition placeholder:text-[var(--webinar-muted-text)] focus:border-[var(--webinar-secondary)] focus:ring-2 focus:ring-[var(--webinar-secondary)]/10"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="enq-source"
                      className="text-[15px] font-medium text-[var(--webinar-text)]"
                    >
                      How did you hear about us?
                    </label>
                    <span className="text-[11px] text-[var(--webinar-muted-text)]">
                      Optional
                    </span>
                  </div>
                  <select
                    id="enq-source"
                    name="source"
                    value={form.source}
                    onChange={handleChange}
                    className="h-12 w-full appearance-none rounded-xl border border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-3.5 text-sm text-[var(--webinar-text)] outline-none transition focus:border-[var(--webinar-secondary)] focus:ring-2 focus:ring-[var(--webinar-secondary)]/10"
                  >
                    <option value="">Select an option</option>
                    {SOURCE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm leading-5 text-red-700"
                  >
                    {error}
                  </div>
                )}
              </div>
            </div>

            <div className="shrink-0 border-t border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-5 py-4 sm:px-7">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--webinar-primary)] px-5 text-sm font-semibold text-white transition hover:opacity-90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send enquiry</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <div className="mt-3 flex items-center justify-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--webinar-muted-text)]" />
                <span className="text-[11px] text-[var(--webinar-muted-text)]">
                  Your information is kept private
                </span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
