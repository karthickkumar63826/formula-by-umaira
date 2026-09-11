"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import RegistrationModal from "@/components/RegistrationModal";

export default function StickyRegisterBar({
  slug,
  price,
  currency = "INR",
  themeVariables,
  whatsappCommunityLink,
  startAt,
}) {
  const [show, setShow] = useState(false);
  const [registrationVisible, setRegistrationVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [countdown, setCountdown] = useState(null);

  function getCountdownParts(startDate) {
    if (!startDate) return null;

    const target = new Date(startDate).getTime();

    if (Number.isNaN(target)) return null;

    const difference = Math.max(0, target - Date.now());

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isLive: difference === 0,
    };
  }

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

  useEffect(() => {
    if (!startAt) {
      setCountdown(null);
      return;
    }

    // First client-side calculation
    const updateCountdown = () => {
      setCountdown(getCountdownParts(startAt));
    };

    updateCountdown();

    const interval = window.setInterval(updateCountdown, 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, [startAt]);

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
          {/* GRADIENT BAR */}

          <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[var(--webinar-primary)] via-[var(--webinar-secondary)] to-[var(--webinar-accent)] shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            {/* SUBTLE LIGHT */}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/[0.03] via-white/[0.10] to-transparent" />

            {/* CONTENT */}

            <div className="relative flex items-center justify-between gap-3 px-3 py-3 sm:gap-5 sm:px-5 sm:py-4">
              {/* =================================================
                  COUNTDOWN
              ================================================= */}

              <div className="flex min-w-0 flex-1 items-center">
                {countdown?.isLive ? (
                  <div className="flex items-center gap-2.5 rounded-xl bg-white/10 px-3 py-2 backdrop-blur-md sm:px-4">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inset-0 animate-ping rounded-full bg-white/70" />

                      <span className="relative h-2.5 w-2.5 rounded-full bg-white" />
                    </span>

                    <span className="text-xs font-bold tracking-[0.12em] text-white sm:text-sm">
                      LIVE NOW
                    </span>
                  </div>
                ) : countdown ? (
                  <div className="flex items-center gap-2 sm:gap-3">
                    {/* LABEL */}

                    <span className="hidden text-[9px] font-bold uppercase tracking-[0.2em] text-white/70 sm:block">
                      Starts in
                    </span>

                    {/* SEPARATOR */}

                    <div className="hidden h-8 w-px bg-white/20 sm:block" />

                    {/* COUNTDOWN */}

                    <div className="flex items-center gap-1.5 sm:gap-2">
                      {[
                        {
                          value: countdown.days,
                          label: "DAYS",
                        },
                        {
                          value: countdown.hours,
                          label: "HRS",
                        },
                        {
                          value: countdown.minutes,
                          label: "MIN",
                        },
                        {
                          value: countdown.seconds,
                          label: "SEC",
                        },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="flex h-[46px] w-[44px] flex-col items-center justify-center rounded-[10px] border border-white/15 bg-black/10 backdrop-blur-md sm:h-[52px] sm:w-[52px]"
                        >
                          <span className="text-[15px] font-bold tabular-nums leading-none tracking-[-0.03em] text-white sm:text-[17px]">
                            {String(item.value).padStart(2, "0")}
                          </span>

                          <span className="mt-1 text-[6px] font-bold uppercase tracking-[0.12em] text-white/50 sm:text-[7px]">
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  // Empty placeholder during hydration.
                  // Prevents server/client mismatch.
                  <div className="h-[46px] w-[180px] sm:h-[52px]" />
                )}
              </div>

              {/* =================================================
                  REGISTER BUTTON
              ================================================= */}

              <button
                type="button"
                onClick={handleRegister}
                className="group relative flex min-h-[48px] shrink-0 items-center gap-3 overflow-hidden rounded-xl bg-white px-4 text-left shadow-[0_8px_25px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.25)] active:scale-[0.97] sm:min-h-[56px] sm:min-w-[185px] sm:px-5"
              >
                {/* HOVER GRADIENT */}

                <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--webinar-primary)]/5 via-[var(--webinar-secondary)]/10 to-[var(--webinar-accent)]/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* BUTTON CONTENT */}

                <span className="relative flex min-w-0 flex-1 flex-col">
                  <span className="text-[11px] font-bold leading-none tracking-[-0.01em] text-[var(--webinar-text)] sm:text-sm">
                    {isFree ? "Join Now" : "Register Now"}
                  </span>

                  <span className="mt-1.5 text-sm font-extrabold leading-none tracking-[-0.03em] text-[var(--webinar-secondary)] sm:text-base">
                    {formattedPrice}
                  </span>
                </span>

                {/* ARROW */}

                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--webinar-primary)] via-[var(--webinar-secondary)] to-[var(--webinar-accent)] text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-9 sm:w-9">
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
          whatsappCommunityLink={whatsappCommunityLink}
          startAt={startAt}
        />
      )}
    </>
  );
}
