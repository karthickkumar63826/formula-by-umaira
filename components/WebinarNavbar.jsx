"use client";

import { useState } from "react";
import RegistrationModal from "@/components/RegistrationModal";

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
      <nav
        className="sticky top-0 z-40 border-b bg-[var(--webinar-surface)]/95 backdrop-blur"
        style={themeVariables}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a
            href="#top"
            className="flex shrink-0 items-center"
            aria-label="Formula by Umaira"
          >
            <img
              src="/siteimages/fbuimagelogo.png"
              alt="Formula by Umaira Logo"
              className="h-11 w-auto object-contain"
            />
          </a>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="group inline-flex items-center gap-3 rounded-xl bg-linear-to-br from-[var(--webinar-primary)] to-[var(--webinar-secondary)] px-3 py-2 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
          >
            <span className="flex flex-col items-start leading-none">
              <span className="text-[10px] font-semibold tracking-wide sm:text-[11px]">
                Register Now
              </span>
            </span>

            <span className="flex items-center gap-2">
              <span className="h-7 w-px bg-white/20" />

              <span className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-bold text-[var(--webinar-primary)] sm:text-xs">
                {price}
              </span>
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
          whatsappCommunityLink={webinar.whatsappCommunityLink}
          startAt={webinar.startAt}
        />
      )}
    </>
  );
}
