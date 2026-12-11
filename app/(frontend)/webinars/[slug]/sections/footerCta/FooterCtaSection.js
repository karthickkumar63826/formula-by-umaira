"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Check, Clock3, Sparkles } from "lucide-react";
import RegistrationModal from "../../../../../../components/RegistrationModal";
import { DEFAULT_WEBINAR_FOOTER_CTA } from "../../../../../../constants/webinarFooterCta";

export default function FooterCtaSection({
  hero = {},
  webinar,
  themeVariables,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const staticCopy = DEFAULT_WEBINAR_FOOTER_CTA;
  const hours = Number(hero.durationHours) || 2;
  const date = webinar.startAt
    ? new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      }).format(new Date(webinar.startAt))
    : "Date to be announced";
  const price = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: webinar.currency || "INR",
    maximumFractionDigits: 0,
  }).format(Number(webinar.price || 0));
  const content = {
    masterclassTitle:
      hero.headline || DEFAULT_WEBINAR_FOOTER_CTA.masterclassTitle,
    classDetails: `${hours} ${hours === 1 ? "Hour" : "Hours"} | Live Online | ${hero.details?.language || "Tamil & English"}`,
    offer: hero.included || "FREE KIT + SHIPPING + CERTIFICATE",
    priceText: `Just ${price}`,
  };
  const { masterclassTitle, classDetails, offer, priceText } = content;

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative isolate overflow-hidden border-t border-[var(--webinar-secondary)]/30 bg-[var(--webinar-primary)] px-4 py-16 text-white sm:py-20 lg:py-28"
      >
        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--webinar-secondary)]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--webinar-secondary)]">
                Your Next Step
              </span>
            </div>

            <h2 className="mt-6 max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
              {staticCopy.headline}
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">
              {staticCopy.description}
            </p>

            <div className="mt-7 max-w-2xl border-l-2 border-[var(--webinar-secondary)] pl-5">
              <p className="text-base font-semibold leading-7 text-white sm:text-lg">
                {staticCopy.reflection}
              </p>
              <p className="mt-1 text-sm leading-7 text-white/65 sm:text-base">
                {staticCopy.encouragement}
              </p>
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.15em] text-[var(--webinar-secondary)]">
              {staticCopy.postscript}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-[var(--webinar-secondary)]/30 bg-white/[0.06] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.24)] backdrop-blur-sm sm:p-7">
              <div className="flex items-center gap-2 text-[var(--webinar-secondary)]">
                <Sparkles className="h-4 w-4" />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em]">
                  Masterclass
                </span>
              </div>

              {masterclassTitle && (
                <h3 className="mt-4 text-lg font-extrabold leading-snug text-white sm:text-xl">
                  {masterclassTitle}
                </h3>
              )}

              <div className="mt-6 space-y-4 border-y border-white/10 py-5">
                {date && (
                  <div className="flex items-center gap-3 text-sm text-white/80">
                    <CalendarDays className="h-4 w-4 shrink-0 text-[var(--webinar-secondary)]" />
                    <span>{date}</span>
                  </div>
                )}
                {classDetails && (
                  <div className="flex items-center gap-3 text-sm leading-6 text-white/80">
                    <Clock3 className="h-4 w-4 shrink-0 text-[var(--webinar-secondary)]" />
                    <span>{classDetails}</span>
                  </div>
                )}
                {offer && (
                  <div className="flex items-start gap-3 text-sm font-semibold leading-6 text-white">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--webinar-secondary)]" />
                    <span>{offer}</span>
                  </div>
                )}
              </div>

              {/* {priceText && (
                <p className="mt-5 text-center text-2xl font-extrabold tracking-tight text-[var(--webinar-secondary)]">
                  {priceText}
                </p>
              )} */}

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--webinar-secondary)] px-5 py-4 text-center text-sm font-extrabold leading-5 text-[var(--webinar-primary)] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:brightness-105"
              >
                Register for {priceText.replace(/^Just\s*/i, "")}
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {modalOpen && (
        <RegistrationModal
          slug={webinar.slug}
          themeVariables={themeVariables}
          onClose={() => setModalOpen(false)}
          price={webinar.price}
          startAt={webinar.startAt}
        />
      )}
    </>
  );
}
