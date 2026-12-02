"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import RegistrationModal from "@/components/RegistrationModal";
import EnquiryModal from "@/components/EnquiryModal";

export default function StickyRegisterBar({
  slug,
  price,
  currency = "INR",
  themeVariables,
  startAt,
}) {
  const [show, setShow] = useState(false);
  const [registrationVisible, setRegistrationVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const isFree = !price || Number(price) <= 0;

  const formattedPrice = isFree
    ? "Free"
    : new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: currency || "INR",
        maximumFractionDigits: 0,
      }).format(Number(price));

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* =========================================================
     REGISTER SECTION OBSERVER
  ========================================================= */

  useEffect(() => {
    const registerSection = document.getElementById("register");

    if (!registerSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setRegistrationVisible(entry.isIntersecting);
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(registerSection);

    return () => observer.disconnect();
  }, []);

  /* =========================================================
     REGISTER
  ========================================================= */

  const handleRegister = () => {
    setModalOpen(true);
  };

  const shouldShow = show && !registrationVisible;

  return (
    <>
      {/* =====================================================
          STICKY REGISTER BAR
      ===================================================== */}

      <div
        className={`fixed inset-x-0 bottom-0 z-50 px-3 pb-3 sm:px-5 sm:pb-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          shouldShow
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-[140%] opacity-0"
        }`}
      >
        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-2xl bg-[var(--webinar-primary)] shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            {/* CONTENT */}
            <div className="relative flex items-center justify-between gap-2 px-2 py-2 sm:gap-5 sm:px-5 sm:py-4">
              <div className="hidden min-w-0 flex-1 items-center gap-2 text-white sm:flex">
                {!isFree && (
                  <span className="hidden rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-xs font-extrabold uppercase tracking-wide sm:inline">
                    {formattedPrice} only
                  </span>
                )}
                <span className="text-[10px] font-bold uppercase tracking-[.12em] sm:text-xs">
                  Free kit included{" "}
                  <span className="hidden sm:inline">| shipping included</span>
                </span>
              </div>

              {/* =================================================
                  ENQUIRY BUTTON
              ================================================= */}

              <button
                type="button"
                onClick={() => setEnquiryOpen(true)}
                className="flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-2 py-2 text-[10px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:min-w-fit sm:flex-none sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                <span className="truncate">Talk to a counsellor</span>
              </button>

              {/* =================================================
                  REGISTER BUTTON
              ================================================= */}

              <button
                type="button"
                onClick={handleRegister}
                className="group relative flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl bg-white px-2 text-left shadow-[0_8px_25px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.25)] active:scale-[0.97] sm:min-h-[56px] sm:min-w-[185px] sm:flex-none sm:justify-between sm:gap-3 sm:px-5"
              >
                {/* BUTTON CONTENT */}

                <span className="relative flex min-w-0 flex-col">
                  <span className="text-[10px] font-bold leading-none tracking-[-0.01em] text-[var(--webinar-text)] sm:text-sm">
                    Register Now
                  </span>

                  <span className="mt-1 text-xs font-extrabold leading-none tracking-[-0.03em] text-[var(--webinar-secondary)] sm:mt-1.5 sm:text-base">
                    {isFree ? formattedPrice : `${formattedPrice} only`}
                  </span>
                </span>

                {/* ARROW */}

                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--webinar-primary)] text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-9 sm:w-9">
                  <ArrowUpRight
                    className="h-4 w-4 sm:h-[17px] sm:w-[17px]"
                    strokeWidth={2.2}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          MODAL
      ===================================================== */}

      {modalOpen && (
        <RegistrationModal
          slug={slug}
          themeVariables={themeVariables}
          onClose={() => setModalOpen(false)}
          price={price}
          startAt={startAt}
        />
      )}

      {enquiryOpen && (
        <EnquiryModal
          slug={slug}
          themeVariables={themeVariables}
          onClose={() => setEnquiryOpen(false)}
        />
      )}
    </>
  );
}
