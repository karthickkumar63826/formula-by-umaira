"use client";

import { useEffect, useState } from "react";
import RegistrationModal from "@/components/RegistrationModal";
import WebinarTicker from "./WebinarTicker";
import Link from "next/link";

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

function Countdown({ startAt, onExpired }) {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const target = new Date(startAt).getTime();
    if (!startAt || Number.isNaN(target)) return;

    const update = () => {
      const remaining = target - Date.now();
      if (remaining <= 0) {
        setTimeLeft({ expired: true });
        onExpired?.(true);
        return;
      }

      onExpired?.(false);

      setTimeLeft({
        expired: false,
        days: Math.floor(remaining / 86400000),
        hours: Math.floor((remaining % 86400000) / 3600000),
        minutes: Math.floor((remaining % 3600000) / 60000),
        seconds: Math.floor((remaining % 60000) / 1000),
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [startAt, onExpired]);

  if (!timeLeft) return null;

  if (timeLeft.expired) {
    return (
      <div
        role="status"
        className="shrink-0 rounded-lg bg-[var(--webinar-primary)] px-2 py-1 text-[10px] font-bold leading-tight text-white shadow-sm sm:px-3 sm:py-1.5 sm:text-xs"
      >
        Masterclass has started
      </div>
    );
  }

  return (
    <div
      role="timer"
      aria-label={`${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes and ${timeLeft.seconds} seconds until the masterclass`}
      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--webinar-primary)] bg-[var(--webinar-secondary)] px-1.5 py-1 text-black sm:gap-1.5 sm:px-2.5 sm:py-1.5 shadow-[2px_3px_0px_var(--webinar-primary)]"
    >
      {[
        [timeLeft.days, "Days"],
        [timeLeft.hours, "Hrs"],
        [timeLeft.minutes, "Min"],
        [timeLeft.seconds, "Sec"],
      ].map(([value, label]) => (
        <span
          key={label}
          className="min-w-[1.4rem] text-center sm:min-w-[1.8rem]"
        >
          <span className="block text-xs font-extrabold leading-none tabular-nums sm:text-sm">
            {String(value).padStart(2, "0")}
          </span>
          <span className="block text-[7px] font-medium uppercase tracking-wide text-black sm:text-[9px]">
            {label}
          </span>
        </span>
      ))}
    </div>
  );
}

export default function WebinarNavbar({ webinar, themeVariables }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const price = formatPrice(webinar.price, webinar.currency);

  return (
    <>
      <WebinarTicker webinar={webinar} />

      <nav
        aria-label="Webinar navigation"
        className="sticky top-0 z-40 bg-[#1b1b1b]"
        style={themeVariables}
      >
        <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-2 overflow-hidden px-4 py-3 sm:px-7 sm:py-5 lg:px-9">
          <Link
            href="/"
            className="flex min-w-0 shrink-0 items-center"
            aria-label="Formula by Umaira"
          >
            <img
              src="/siteimages/fbulogo2.png"
              alt="Formula by Umaira Logo"
              className="h-9 w-auto object-contain md:h-12"
            />
          </Link>

          <div className="hidden order-3 lg:flex w-full items-center justify-center gap-1.5 rounded-2xl border border-[var(--webinar-border)] bg-[var(--webinar-background)] p-1.5 sm:order-none sm:w-auto sm:justify-start sm:gap-2 sm:border-0 sm:bg-transparent sm:p-0">
            {[
              ["curriculum", "curriculum"],
              ["mentor", "Meet Umaira"],
              ["faq", "FAQs"],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-100 transition hover:bg-[var(--webinar-surface)] hover:text-[var(--webinar-primary)] sm:px-4 sm:text-base"
              >
                {label}
              </a>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {!hasStarted && (
              <span className="max-w-12 text-right text-[8px] font-bold uppercase leading-tight tracking-wide text-white sm:max-w-none sm:text-[10px]">
                Workshop starts in
              </span>
            )}
            <Countdown startAt={webinar.startAt} onExpired={setHasStarted} />
          </div>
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
