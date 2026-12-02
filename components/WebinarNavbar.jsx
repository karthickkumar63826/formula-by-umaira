"use client";

import { useState } from "react";
import RegistrationModal from "@/components/RegistrationModal";
import WebinarTicker from "./WebinarTicker";

function formatPrice(price, currency = "INR") {
  if (!price || Number(price) <= 0) {
    return "Free";
  }

  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(Number(price));
  } catch {
    return `₹${Number(price).toLocaleString("en-IN")}`;
  }
}

export default function WebinarNavbar({ webinar, themeVariables }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const price = formatPrice(webinar.price, webinar.currency);

  return (
    <>
      <WebinarTicker webinar={webinar} />

      <nav
        aria-label="Webinar navigation"
        className="sticky top-0 z-40 "
        style={themeVariables}
      >
        <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-7 gap-y-4 overflow-hidden  px-5 py-5 sm:px-7 lg:px-9">
          <a
            href="#top"
            className="flex min-w-0 shrink-0 items-center"
            aria-label="Formula by Umaira"
          >
            <img
              src="/siteimages/fbulogo2.png"
              alt="Formula by Umaira Logo"
              className=" w-auto object-contain h-16"
            />
          </a>

          <div className="hidden order-3 lg:flex w-full items-center justify-center gap-1.5 rounded-2xl border border-[var(--webinar-border)] bg-[var(--webinar-background)] p-1.5 sm:order-none sm:ml-auto sm:w-auto sm:justify-start sm:gap-2 sm:border-0 sm:bg-transparent sm:p-0">
            {[
              ["curriculum", "curriculum"],
              ["mentor", "Meet Umaira"],
              ["faq", "FAQs"],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="rounded-xl px-3.5 py-2.5 text-xs font-bold text-[var(--webinar-muted-text)] transition hover:bg-[var(--webinar-surface)] hover:text-[var(--webinar-primary)] sm:px-4 sm:text-base"
              >
                {label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className=" group hidden lg:inline-flex min-h-12 shrink-0 items-center gap-3 rounded-2xl bg-[var(--webinar-primary)] px-4 py-3 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 sm:min-h-14 sm:gap-4 sm:px-6"
          >
            <span className="text-xs font-extrabold tracking-wide sm:text-sm">
              Join Masterclass
            </span>
            <span className="rounded-xl bg-[var(--webinar-secondary)] px-3 py-2 text-xs font-extrabold text-black sm:px-3.5 sm:text-sm">
              {price}
            </span>
          </button>
        </div>
      </nav>

      {isModalOpen && (
        <RegistrationModal
          onClose={() => setIsModalOpen(false)}
          slug={webinar.slug}
          price={webinar.price}
          currency={webinar.currency}
          themeVariables={themeVariables}
          startAt={webinar.startAt}
        />
      )}
    </>
  );
}
