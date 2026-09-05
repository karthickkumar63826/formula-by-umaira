"use client";

import { motion } from "framer-motion";
import { Check, X, ArrowUpRight } from "lucide-react";

const easing = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 24,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.7,
      ease: easing,
    },
  },
};

const stagger = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function AudienceFitAnimatedContent({
  forGroup = {},
  notForGroup = {},
}) {
  const validForItems = forGroup.items?.filter(Boolean) || [];
  const validNotForItems = notForGroup.items?.filter(Boolean) || [];

  const hasFor = forGroup.headline || validForItems.length > 0;
  const hasNotFor = notForGroup.headline || validNotForItems.length > 0;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.12,
      }}
      variants={stagger}
      className="relative"
    >
      {/* ================= BACKGROUND WORD ================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 left-0 select-none overflow-hidden"
      >
        <span className="block text-[4.5rem] font-bold uppercase leading-none tracking-[-0.08em] text-[var(--webinar-primary)] opacity-[0.055] sm:text-[7rem] lg:text-[10rem]">
          AUDIENCE
        </span>
      </div>

      {/* ================= HEADER ================= */}

      <motion.div
        variants={fadeUp}
        className="relative z-10 border-b border-[var(--webinar-border)] pb-7"
      >
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 className="max-w-3xl text-2xl font-semibold leading-[1.15] tracking-[-0.04em] text-[var(--webinar-text)] sm:text-3xl lg:text-4xl">
              Know exactly whether this masterclass is right for you.
            </h2>
          </div>
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-[var(--webinar-secondary)]" />

              <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--webinar-secondary)]">
                Audience Fit
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ================= SPLIT CONTENT ================= */}

      <motion.div
        variants={stagger}
        className="relative z-10 mt-5 grid border border-[var(--webinar-border)] lg:grid-cols-2"
      >
        {/* ================= FOR YOU ================= */}

        {hasFor && (
          <motion.div
            variants={fadeUp}
            className="relative overflow-hidden bg-[var(--webinar-surface)]"
          >
            {/* BACKGROUND TEXT */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-1 -top-5 select-none text-[6rem] font-bold leading-none tracking-[-0.08em] text-[var(--webinar-primary)] opacity-[0.035]"
            >
              YES
            </span>

            {/* HEADER */}

            <div className="relative flex items-center justify-between border-b border-[var(--webinar-border)] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center bg-[var(--webinar-primary)] text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>

                <div>
                  <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-[var(--webinar-secondary)]">
                    Right For You
                  </span>

                  <h3 className="mt-0.5 text-sm font-semibold tracking-[-0.02em] text-[var(--webinar-text)] sm:text-base">
                    {forGroup.headline || "This is for you if..."}
                  </h3>
                </div>
              </div>

              <span className="text-[9px] font-bold tracking-[0.18em] text-[var(--webinar-secondary)]">
                01
              </span>
            </div>

            {/* ITEMS */}

            {validForItems.length > 0 && (
              <motion.div variants={stagger} className="relative bg-white">
                {validForItems.map((item, index) => (
                  <motion.div
                    key={index}
                    variants={fadeUp}
                    className="group relative grid grid-cols-[22px_1fr] gap-3 border-b border-[var(--webinar-border)] px-5 py-4 last:border-b-0 sm:px-6"
                  >
                    {/* NUMBER */}

                    <span className="pt-[2px] text-[9px] font-bold tracking-[0.12em] text-[var(--webinar-secondary)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* TEXT */}

                    <p className="pr-3 text-[13px] leading-[1.65] text-[var(--webinar-text)]">
                      {item}
                    </p>

                    {/* HOVER ACCENT */}

                    <span className="absolute bottom-0 left-0 h-px w-0 bg-[var(--webinar-secondary)] transition-all duration-500 group-hover:w-full" />
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* SIDE ACCENT */}
          </motion.div>
        )}

        {/* ================= NOT FOR YOU ================= */}

        {hasNotFor && (
          <motion.div
            variants={fadeUp}
            className="relative overflow-hidden border-t border-[var(--webinar-border)] bg-white lg:border-l lg:border-t-0"
          >
            {/* BACKGROUND TEXT */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-1 -top-5 select-none text-[6rem] font-bold leading-none tracking-[-0.08em] text-[var(--webinar-primary)] opacity-[0.035]"
            >
              NO
            </span>

            {/* HEADER */}

            <div className="relative flex items-center justify-between border-b border-[var(--webinar-border)] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center  bg-[var(--webinar-primary)] text-white">
                  <X className="h-3.5 w-3.5" />
                </span>

                <div>
                  <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-[var(--webinar-muted-text)]">
                    Not The Right Fit
                  </span>

                  <h3 className="mt-0.5 text-sm font-semibold tracking-[-0.02em] text-[var(--webinar-text)] sm:text-base">
                    {notForGroup.headline || "This is NOT for you if..."}
                  </h3>
                </div>
              </div>

              <span className="text-[9px] font-bold tracking-[0.18em] text-[var(--webinar-muted-text)]">
                02
              </span>
            </div>

            {/* ITEMS */}

            {validNotForItems.length > 0 && (
              <motion.div variants={stagger} className="relative">
                {validNotForItems.map((item, index) => (
                  <motion.div
                    key={index}
                    variants={fadeUp}
                    className="group relative grid grid-cols-[22px_1fr] gap-3 border-b border-[var(--webinar-border)] px-5 py-4 last:border-b-0 sm:px-6"
                  >
                    {/* NUMBER */}

                    <span className="pt-[2px] text-[9px] font-bold tracking-[0.12em] text-[var(--webinar-secondary)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* TEXT */}

                    <p className="pr-3 text-[13px] leading-[1.65] text-[var(--webinar-muted-text)]">
                      {item}
                    </p>

                    {/* HOVER ACCENT */}

                    <span className="absolute bottom-0 left-0 h-px w-0 bg-[var(--webinar-primary)] opacity-30 transition-all duration-500 group-hover:w-full" />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
