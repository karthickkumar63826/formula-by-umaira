"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Beaker,
  BookOpenCheck,
  Compass,
  FlaskConical,
  Lightbulb,
  Sparkles,
} from "lucide-react";

const DEFAULT_ITEMS = [
  {
    title: "Make Your Own Serum",
    description:
      "Learn to prepare the serum independently instead of always buying ready-made products.",
  },
  {
    title: "Understand What's Inside Your Skincare",
    description: "Get to know cosmetic ingredients and how they work together.",
  },
  {
    title: "Become More Independent",
    description:
      "Build the confidence to formulate without always depending on someone else.",
  },
  {
    title: "Discover a New Skill",
    description:
      "Explore your interest in cosmetic science and product creation.",
  },
  {
    title: "Take the First Step Towards Your Own Brand",
    description:
      "Dreaming of starting a skincare brand someday? Begin by learning how products are made.",
  },
  {
    title: "Keep Creating",
    description:
      "Build a foundation for learning more cosmetic formulations in the future.",
  },
];

const ICONS = [
  Beaker,
  BookOpenCheck,
  Compass,
  Lightbulb,
  Sparkles,
  FlaskConical,
];

export default function FuturePossibilitiesSection({ data = {} }) {
  const items = (
    Array.isArray(data.items) && data.items.length ? data.items : DEFAULT_ITEMS
  ).filter((item) => item?.title || item?.description);
  const headline =
    data.headline || "One Serum Today. Bigger Possibilities Tomorrow.";
  const closing =
    data.closing ||
    "Your first serum could be the beginning of something much bigger.";

  return (
    <section className="relative overflow-hidden border-y border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-8 hidden h-64 w-64 rounded-full border border-[var(--webinar-secondary)]/35 lg:block"
      />
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "radial-gradient(var(--webinar-primary) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="mt-5 text-3xl font-black leading-tight text-[var(--webinar-text)] sm:text-3xl lg:text-4xl">
            {headline}
          </h2>
        </motion.header>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <motion.article
                key={`${item.title}-${index}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
                whileHover={{ y: -3 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--webinar-border)] bg-[var(--webinar-surface)] p-5 shadow-[0_8px_24px_rgba(15,20,23,0.05)] transition-shadow hover:shadow-[0_12px_30px_rgba(15,20,23,0.1)] sm:p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--webinar-primary)] text-[var(--webinar-secondary)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[10px] font-black tracking-[0.18em] text-[var(--webinar-muted-text)]/50">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold leading-snug text-[var(--webinar-text)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--webinar-muted-text)]">
                  {item.description}
                </p>
                <ArrowUpRight className="absolute bottom-5 right-5 h-4 w-4 text-[var(--webinar-secondary)] opacity-0 transition-opacity group-hover:opacity-100" />
              </motion.article>
            );
          })}
        </div>

        {closing && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="mt-4  text-center text-base font-extrabold leading-relaxed text-primary sm:mt-10 sm:text-lg"
          >
            {closing}
          </motion.p>
        )}
      </div>
    </section>
  );
}
