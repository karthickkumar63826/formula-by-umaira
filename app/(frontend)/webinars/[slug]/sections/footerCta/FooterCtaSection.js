"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import RegistrationModal from "../../../../../../components/RegistrationModal";

export default function FooterCtaSection({ data, webinar, themeVariables }) {
  const [modalOpen, setModalOpen] = useState(false);
  const {
    headline,
    paragraphs = [],
    benefits = [],
    closingText,
    cta = {},
    secondaryCta = {},
    postscript,
  } = data;

  const validParagraphs = paragraphs.filter(Boolean);
  const validBenefits = benefits.filter(Boolean);

  if (!headline) return null;

  return (
    <section className="relative overflow-hidden bg-[var(--webinar-primary)] px-4 py-14 sm:py-16 lg:py-20">
      {/* ================= BACKGROUND ================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="pointer-events-none absolute -left-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[var(--webinar-secondary)]/20 blur-3xl" />

      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[var(--webinar-accent)]/10 blur-3xl" />

      {/* ================= CONTENT ================= */}

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* ================= LEFT CONTENT ================= */}

          <div className="lg:col-span-7">
            {/* LABEL */}

            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--webinar-accent)]" />

              <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-white/60">
                Your Next Step
              </span>
            </div>

            {/* HEADLINE */}

            <h2 className="mt-6 max-w-3xl text-3xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-3xl lg:text-4xl">
              {headline}
            </h2>

            {/* PARAGRAPHS */}

            {validParagraphs.length > 0 && (
              <div className="mt-6 max-w-2xl space-y-4">
                {validParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={`text-sm leading-[1.8] sm:text-[15px] ${
                      index === 0 ? "text-white/85" : "text-white/65"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {/* BENEFITS */}

            {validBenefits.length > 0 && (
              <div className="mt-8 max-w-2xl border-t border-white/15 pt-6">
                <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-white/50">
                  What You&apos;ll Get
                </span>

                <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {validBenefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center border border-white/20 text-[var(--webinar-accent)]">
                        <Check className="h-3 w-3" />
                      </span>

                      <p className="text-[13px] leading-[1.6] text-white/75">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CLOSING */}

            {closingText && (
              <div className="mt-8 flex items-start gap-4">
                <span className="mt-1 h-9 w-px shrink-0 bg-[var(--webinar-accent)]" />

                <p className="max-w-xl text-base font-medium leading-[1.65] text-white sm:text-lg">
                  {closingText}
                </p>
              </div>
            )}

            {/* POSTSCRIPT */}

            {postscript && (
              <p className="mt-6 text-xs italic leading-relaxed text-white/45">
                {postscript}
              </p>
            )}
          </div>

          {/* ================= RIGHT CTA ================= */}

          <div className="lg:col-span-5">
            <div className="relative">
              {/* OFFSET BORDER */}

              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 hidden h-full w-full border border-white/15 lg:block"
              />

              {/* CARD */}

              <div className="relative border border-white/20 bg-white p-5 shadow-[0_30px_80px_rgba(0,0,0,0.2)] sm:p-6">
                {/* CARD HEADER */}

                <div className="flex items-start justify-between gap-5 border-b border-black/10 pb-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-[var(--webinar-secondary)]" />

                      <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-[var(--webinar-secondary)]">
                        Reserve Your Spot
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold tracking-[-0.025em] text-[var(--webinar-text)]">
                      Join the masterclass
                    </h3>
                  </div>

                  <ArrowUpRight className="h-4 w-4 text-[var(--webinar-secondary)]" />
                </div>

                {/* SECONDARY CTA */}

                {secondaryCta.text && (
                  <div className="mt-4 border-t border-[var(--webinar-border)] pt-4">
                    <p className="text-center text-[11px] leading-relaxed text-[var(--webinar-muted-text)]">
                      {secondaryCta.text}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="mt-5 flex w-full items-center justify-center gap-2 bg-[var(--webinar-primary)] px-5 py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  {cta.text || "Register Now"}
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                {/* FOOTER */}

                <div className="mt-5 flex items-center justify-between border-t border-[var(--webinar-border)] pt-4">
                  <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-[var(--webinar-muted-text)]">
                    Limited seats available
                  </span>

                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--webinar-accent)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <RegistrationModal
          slug={webinar.slug}
          themeVariables={themeVariables}
          onClose={() => setModalOpen(false)}
          price={webinar.price}
          whatsappCommunityLink={webinar.whatsappCommunityLink}
          startAt={webinar.startAt}
        />
      )}
    </section>
  );
}
