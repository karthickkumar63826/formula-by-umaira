"use client";

import { useEffect, useState } from "react";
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

function Countdown({ startAt }) {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const target = new Date(startAt).getTime();
    if (!startAt || Number.isNaN(target)) return;

    const update = () => {
      const remaining = target - Date.now();
      if (remaining <= 0) {
        setTimeLeft({ expired: true });
        return;
      }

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
  }, [startAt]);

  if (!timeLeft) return null;

  if (timeLeft.expired) {
    return (
      <div
        role="status"
        className="shrink-0 rounded-xl bg-[var(--webinar-primary)] px-3 py-2 text-xs font-bold text-white shadow-sm sm:rounded-2xl sm:px-4 sm:py-3 sm:text-sm"
      >
        Masterclass has started
      </div>
    );
  }

  return (
    <div
      role="timer"
      aria-label={`${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes and ${timeLeft.seconds} seconds until the masterclass`}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--webinar-primary)] bg-[var(--webinar-secondary)] px-2.5 py-2 text-black sm:gap-2 sm:rounded-2xl sm:px-4 sm:py-2.5 lg:px-5 shadow-[3px_5px_0px_var(--webinar-primary)]"
    >
      {[
        [timeLeft.days, "Days"],
        [timeLeft.hours, "Hrs"],
        [timeLeft.minutes, "Min"],
        [timeLeft.seconds, "Sec"],
      ].map(([value, label]) => (
        <span
          key={label}
          className="min-w-[1.75rem] text-center sm:min-w-[2.25rem]"
        >
          <span className="block text-sm font-extrabold leading-tight tabular-nums sm:text-base">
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

  const price = formatPrice(webinar.price, webinar.currency);

  return (
    <>
      <WebinarTicker webinar={webinar} />

      <nav
        aria-label="Webinar navigation"
        className="sticky top-0 z-40 "
        style={themeVariables}
      >
        <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-2 overflow-hidden px-4 py-3 sm:px-7 sm:py-5 lg:px-9">
          <a
            href="#top"
            className="flex min-w-0 shrink-0 items-center"
            aria-label="Formula by Umaira"
          >
            <img
              src="/siteimages/fbulogo.png"
              alt="Formula by Umaira Logo"
              className="h-14 w-auto object-contain sm:h-16 md:h-18"
            />
          </a>

          <div className="hidden order-3 lg:flex w-full items-center justify-center gap-1.5 rounded-2xl border border-[var(--webinar-border)] bg-[var(--webinar-background)] p-1.5 sm:order-none sm:w-auto sm:justify-start sm:gap-2 sm:border-0 sm:bg-transparent sm:p-0">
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
          <Countdown startAt={webinar.startAt} />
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
