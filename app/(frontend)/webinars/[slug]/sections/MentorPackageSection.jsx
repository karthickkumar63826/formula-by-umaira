"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpenCheck,
  Check,
  Clock3,
  FlaskConical,
  Languages,
  PackageCheck,
  Sparkles,
  Video,
} from "lucide-react";
import RegistrationModal from "@/components/RegistrationModal";

const ACHIEVEMENTS = [
  { value: "Nearly 10 Years", label: "Cosmetic industry experience" },
  { value: "9 Years", label: "Building Honey N Beaute" },
  { value: "400K+", label: "Honey N Beaute customers" },
  { value: "300+", label: "Students trained" },
];

const PACKAGE_ITEMS = [
  { icon: Clock3, text: "2 Hours Live Online Masterclass" },
  { icon: FlaskConical, text: "One Complete Fast Whitening Serum Formulation" },
  { icon: PackageCheck, text: "FREE Raw Materials Kit" },
  { icon: PackageCheck, text: "FREE Kit Shipping" },
  { icon: BadgeCheck, text: "Expert Guidance From a Cosmetic Chemist" },
  { icon: Languages, text: "Tamil & English Teaching" },
  { icon: BookOpenCheck, text: "Beginner-Friendly Practical Learning" },
  { icon: Award, text: "Course Completion Certificate" },
];

const PACKAGE_COPY = {
  eyebrow: "Your complete masterclass package",
  headline: "Here’s everything you get:",
  includedNote: "No separate kit charges. No additional shipping charges.",
  priceLabel: "Everything at just",
  date: "20th December 2026",
  session: "Sunday · Morning Session",
  ctaText: "Book My Seat",
  closing:
    "Start learning from real experience. Start creating with confidence.",
};

function formatPrice(price, currency = "INR") {
  if (!price || Number(price) <= 0) return "Free";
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

export default function MentorPackageSection({
  webinar,
  themeVariables,
  data = {},
}) {
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const packageCopy = { ...PACKAGE_COPY, ...data };
  const registrationPrice = formatPrice(webinar.price, webinar.currency);
  const packageItems =
    Array.isArray(data.items) && data.items.length
      ? data.items
      : PACKAGE_ITEMS.map(({ text }) => text);

  return (
    <>
      <section
        id="mentor"
        className="scroll-mt-32 relative overflow-hidden border-y border-[var(--webinar-border)] px-5 py-16 text-[var(--webinar-text)] sm:px-8 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--webinar-primary)]">
                Learn from real experience
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight sm:text-4xl">
                Your Mentor. Your Inspiration.
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--webinar-secondary)]/60 bg-[var(--webinar-surface)] px-4 py-2 text-xs font-bold text-[var(--webinar-primary)]">
              <BadgeCheck className="h-4 w-4" />
              Cosmetic formulation educator
            </span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="mb-2 grid overflow-hidden rounded-3xl border border-[var(--webinar-primary)] bg-[var(--webinar-primary)] text-white shadow-[8px_8px_0px_var(--webinar-secondary)] lg:grid-cols-[0.82fr_1.18fr]"
          >
            <div className="relative min-h-[25rem] bg-[var(--webinar-primary)] sm:min-h-[34rem]">
              <Image
                src="/siteimages/umaira/umaira4.jpeg"
                alt="Umaira Habib receiving recognition for her work"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-top"
                priority={false}
              />
              <div className="absolute inset-0 bg-[var(--webinar-primary)]/15" />
              <div className="absolute inset-x-0 bottom-0 bg-[var(--webinar-primary)]/90 p-5 text-white backdrop-blur-sm sm:p-6">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[var(--webinar-secondary)]">
                  Your mentor
                </p>
                <p className="mt-1 text-2xl font-black">Umaira Habib</p>
                <p className="mt-1 text-sm text-white/70">
                  Founder of Honey N Beaute & Formula By Umaira
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-8 lg:p-10">
              <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--webinar-secondary)]">
                <Sparkles className="h-4 w-4" />
                Founder of Honey N Beaute & Formula By Umaira
              </p>
              <h3 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
                Umaira Habib
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/65 sm:text-base">
                Learn from a cosmetic chemist who has spent years building a
                beauty brand and teaching practical formulation.
              </p>
              <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--webinar-secondary)]/15 text-[var(--webinar-secondary)]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">
                  Experience that comes from building and teaching
                </span>
              </div>
              <div className="mt-7 grid grid-cols-2 gap-3">
                {ACHIEVEMENTS.map((item, index) => (
                  <div
                    key={item.label}
                    className="relative overflow-hidden rounded-xl border border-white/12 bg-white/[0.055] p-4"
                  >
                    <span className="text-[9px] font-black tracking-[0.18em] text-[var(--webinar-secondary)]/70">
                      0{index + 1}
                    </span>
                    <p className="mt-2 text-xl font-black leading-tight text-[var(--webinar-secondary)] sm:text-2xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-white/60">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5 }}
            className="mt-10 grid gap-0 overflow-hidden rounded-3xl border border-[var(--webinar-border)] bg-[var(--webinar-surface)] shadow-[0_18px_50px_rgba(15,20,23,0.08)] lg:grid-cols-[1fr_19rem]"
          >
            <div className="p-5 sm:p-8 lg:p-10">
              <p className="inline-flex items-center gap-2 rounded-full bg-[var(--webinar-secondary)]/20 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--webinar-primary)]">
                <PackageCheck className="h-4 w-4" />
                {packageCopy.eyebrow}
              </p>
              <h3 className="mt-3 text-2xl font-black sm:text-3xl">
                {packageCopy.headline}
              </h3>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {packageItems.map((item, index) => {
                  const Icon = PACKAGE_ITEMS[index % PACKAGE_ITEMS.length].icon;
                  const text = typeof item === "string" ? item : item?.text;
                  if (!text) return null;

                  return (
                    <li
                      key={`${text}-${index}`}
                      className="flex items-start gap-3 rounded-xl border border-[var(--webinar-border)] bg-[var(--webinar-surface)] p-3.5"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--webinar-primary)] text-[var(--webinar-secondary)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-semibold leading-5 text-[var(--webinar-text)]">
                        {text}
                      </span>
                    </li>
                  );
                })}
              </ul>
              {packageCopy.includedNote && (
                <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-[var(--webinar-muted-text)]">
                  <Check className="h-4 w-4 text-[var(--webinar-primary)]" />
                  {packageCopy.includedNote}
                </p>
              )}
            </div>

            <aside className="flex flex-col justify-between border-t border-[var(--webinar-border)] bg-[var(--webinar-primary)] p-5 text-white sm:p-8 lg:border-l lg:border-t-0 lg:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">
                  {packageCopy.priceLabel}
                </p>
                <p className="mt-2 text-5xl font-black tracking-tight text-[var(--webinar-secondary)]">
                  {registrationPrice}
                </p>
                <div className="mt-6 space-y-3 border-y border-white/10 py-5 text-sm font-semibold text-white/85">
                  <p className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4 text-[var(--webinar-secondary)]" />
                    {packageCopy.date}
                  </p>
                  <p className="flex items-center gap-2">
                    <Video className="h-4 w-4 text-[var(--webinar-secondary)]" />
                    {packageCopy.session}
                  </p>
                </div>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setRegistrationOpen(true)}
                  className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[var(--webinar-secondary)] px-5 py-4 text-sm font-extrabold uppercase tracking-wide text-[var(--webinar-primary)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  {packageCopy.ctaText} — {registrationPrice}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="mt-4 text-center text-xs leading-5 text-white/55">
                  {packageCopy.closing}
                </p>
              </div>
            </aside>
          </motion.div>
        </div>
      </section>

      {registrationOpen && (
        <RegistrationModal
          slug={webinar.slug}
          onClose={() => setRegistrationOpen(false)}
          themeVariables={themeVariables}
          price={webinar.price}
          currency={webinar.currency}
          startAt={webinar.startAt}
        />
      )}
    </>
  );
}
