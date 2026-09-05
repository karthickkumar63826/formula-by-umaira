"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function StickyRegisterBar({ price, currency = "INR" }) {
  const [show, setShow] = useState(false);
  const [registrationVisible, setRegistrationVisible] = useState(false);

  const isFree = !price || Number(price) <= 0;

  const formattedPrice = isFree
    ? "Free"
    : new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: currency || "INR",
        maximumFractionDigits: 0,
      }).format(Number(price));

  /* ================= SCROLL VISIBILITY ================= */

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 450);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* ================= REGISTER OBSERVER ================= */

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

  const handleRegister = () => {
    document.getElementById("register")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const shouldShow = show && !registrationVisible;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 transition-all duration-500 ${
        shouldShow
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="h-[2px] w-full bg-gradient-to-r from-[var(--webinar-primary)] via-[var(--webinar-secondary)] to-[var(--webinar-accent)]" />

      <div className="border-t border-[var(--webinar-border)] bg-[var(--webinar-surface)]/95 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
          <div className="flex min-w-0 items-center gap-3 sm:gap-5">
            {/* ICON */}

            <div className="hidden h-10 w-10 shrink-0 items-center justify-center bg-[var(--webinar-surface-alt)] text-[var(--webinar-secondary)] sm:flex">
              <Sparkles className="h-4 w-4" />
            </div>

            {/* PRICE */}

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-[var(--webinar-muted-text)]">
                  Investment
                </span>

                {!isFree && (
                  <span className="hidden rounded-full bg-[var(--webinar-surface-alt)] px-2 py-0.5 text-[8px] font-semibold text-[var(--webinar-secondary)] sm:inline">
                    One-time
                  </span>
                )}
              </div>

              <div className="mt-1 flex items-baseline gap-3">
                <span className="text-lg font-semibold tracking-[-0.035em] text-[var(--webinar-text)] sm:text-xl">
                  {formattedPrice}
                </span>

                <span className="hidden text-xs text-[var(--webinar-muted-text)] md:inline">
                  Secure your place today
                </span>
              </div>
            </div>
          </div>

          {/* ================= CENTER MESSAGE ================= */}

          <div className="hidden flex-1 justify-center lg:flex">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--webinar-border)]" />

              <span className="text-[10px] font-medium text-[var(--webinar-muted-text)]">
                Learn. Create. Build your next step.
              </span>

              <span className="h-px w-8 bg-[var(--webinar-border)]" />
            </div>
          </div>

          {/* ================= CTA ================= */}

          <button
            type="button"
            onClick={handleRegister}
            className="group relative flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-r from-[var(--webinar-primary)] via-[var(--webinar-secondary)] to-[var(--webinar-primary)] bg-[length:200%_100%] px-6 py-4 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(0,0,0,0.18)] transition-all duration-500 hover:bg-right hover:shadow-[0_12px_30px_rgba(0,0,0,0.25)] active:scale-[0.98] sm:min-w-[205px] sm:px-7"
          >
            {/* SUBTLE LIGHT EFFECT */}

            <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <span className="relative flex items-center gap-2">
              <span>Register Now</span>

              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
