"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Users, Sparkles } from "lucide-react";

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

export default function TargetAudienceAnimatedContent({
  headline,
  items = [],
  paragraphs = [],
}) {
  const validItems = items.filter(Boolean);
  const validParagraphs = paragraphs.filter(Boolean);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.15,
      }}
      variants={stagger}
      className="relative"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <motion.div
        variants={fadeUp}
        className="relative grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12"
      >
        {/* LEFT LABEL */}

        <div className="lg:col-span-8">
          {headline && (
            <h2 className="max-w-3xl text-2xl font-semibold leading-[1.2] tracking-[-0.035em] text-[var(--webinar-text)] sm:text-3xl lg:text-[2.15rem]">
              {headline}
            </h2>
          )}
        </div>

        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[var(--webinar-secondary)]" />

            <span className="text-[9px] font-bold uppercase tracking-[0.26em] text-[var(--webinar-secondary)]">
              Who It's For
            </span>
          </div>
        </div>

        {/* HEADLINE */}
      </motion.div>

      {/* =====================================================
          DIVIDER
      ====================================================== */}

      <motion.div variants={fadeUp} className="mt-9 flex items-center gap-3">
        <span className="h-px flex-1 bg-[var(--webinar-border)]" />

        <span className="h-1.5 w-1.5 rounded-full bg-[var(--webinar-secondary)]" />

        <span className="h-px w-16 bg-[var(--webinar-border)]" />
      </motion.div>

      {/* =====================================================
          AUDIENCE AREA
      ====================================================== */}

      {validItems.length > 0 && (
        <motion.div
          variants={stagger}
          className="mt-10 grid gap-5 lg:grid-cols-12"
        >
          {/* =================================================
              FEATURE PANEL
          ================================================== */}

          <motion.div
            variants={fadeUp}
            className="relative overflow-hidden lg:col-span-4"
          >
            <div
              className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden px-7 py-8 sm:px-8"
              style={{
                background: `
                  linear-gradient(
                    145deg,
                    var(--webinar-primary),
                    var(--webinar-secondary)
                  )
                `,
              }}
            >
              {/* DECORATION */}

              <div
                aria-hidden="true"
                className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/10"
              />

              <div
                aria-hidden="true"
                className="absolute -bottom-24 -left-20 h-56 w-56 rounded-full border border-white/10"
              />

              <div
                aria-hidden="true"
                className="absolute right-7 top-0 h-full w-px bg-white/10"
              />

              {/* TOP */}

              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10">
                    <Users className="h-4 w-4 text-[var(--webinar-accent)]" />
                  </span>

                  <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-white/60">
                    Designed For You
                  </span>
                </div>

                <div className="mt-8 max-w-xs">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                    Inside this masterclass
                  </span>

                  <h3 className="mt-3 text-xl font-semibold leading-[1.3] tracking-[-0.025em] text-white">
                    Find out whether this experience matches where you are right
                    now.
                  </h3>
                </div>
              </div>

              {/* BOTTOM */}

              <div className="relative flex items-center gap-3 border-t border-white/15 pt-6">
                <Sparkles className="h-4 w-4 text-[var(--webinar-accent)]" />

                <span className="text-xs leading-relaxed text-white/65">
                  Built for people ready to move forward with clarity.
                </span>
              </div>
            </div>
          </motion.div>

          {/* =================================================
              AUDIENCE LIST
          ================================================== */}

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {validItems.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                className="group relative overflow-hidden border border-[var(--webinar-border)] bg-[var(--webinar-surface)] transition-all duration-500 hover:-translate-y-1 hover:border-[var(--webinar-secondary)]"
              >
                {/* TOP ACCENT */}

                <div
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--webinar-secondary), var(--webinar-accent))",
                  }}
                />

                <div className="flex h-full min-h-[130px] flex-col justify-between p-5 sm:p-6">
                  {/* TOP */}

                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.18em] text-[var(--webinar-secondary)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--webinar-border)] bg-[var(--webinar-surface-alt)] transition-all duration-300 group-hover:border-[var(--webinar-secondary)]">
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--webinar-secondary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* TEXT */}

                  <div className="mt-6 flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--webinar-surface-alt)]">
                      <Check className="h-3 w-3 text-[var(--webinar-secondary)]" />
                    </span>

                    <p className="text-sm font-medium leading-[1.65] text-[var(--webinar-text)]">
                      {item}
                    </p>
                  </div>
                </div>

                {/* BACKGROUND NUMBER */}

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 -right-2 text-7xl font-semibold leading-none tracking-[-0.08em] text-[var(--webinar-primary)] opacity-[0.035]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* =====================================================
          BOTTOM SUPPORTING CONTENT
      ====================================================== */}

      {validParagraphs.length > 0 && (
        <motion.div
          variants={fadeUp}
          className="relative mt-14 overflow-hidden border border-[var(--webinar-border)]"
        >
          {/* ================= BACKGROUND ACCENT ================= */}

          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `
          linear-gradient(
            135deg,
            var(--webinar-surface-alt),
            var(--webinar-surface)
          )
        `,
            }}
          />

          {/* Decorative line */}

          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-[3px]"
            style={{
              background:
                "linear-gradient(180deg, var(--webinar-secondary), var(--webinar-accent), transparent)",
            }}
          />

          {/* Background decoration */}

          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-[var(--webinar-border)] opacity-60"
          />

          <div
            aria-hidden="true"
            className="absolute bottom-0 right-[18%] top-0 w-px bg-[var(--webinar-border)] opacity-40"
          />

          <div className="relative grid lg:grid-cols-[0.9fr_2fr]">
            {/* ================= LEFT PANEL ================= */}

            <div className="relative border-b border-[var(--webinar-border)] p-7 sm:p-8 lg:border-b-0 lg:border-r">
              <div className="flex h-full flex-col justify-between">
                <div>
                  {/* Small indicator */}

                  <div className="flex items-center gap-3">
                    <span className="relative flex h-8 w-8 items-center justify-center">
                      <span className="absolute h-8 w-8 rounded-full border border-[var(--webinar-secondary)]/30" />

                      <span className="h-2 w-2 rounded-full bg-[var(--webinar-accent)]" />
                    </span>

                    <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--webinar-secondary)]">
                      A Good Fit If
                    </span>
                  </div>

                  <p className="mt-6 max-w-xs text-sm leading-[1.75] text-[var(--webinar-muted-text)]">
                    This is designed for people who recognize themselves
                    somewhere in the following.
                  </p>
                </div>

                {/* Bottom number */}

                <span
                  aria-hidden="true"
                  className="mt-10 block text-[3.5rem] font-semibold leading-none tracking-[-0.07em] text-[var(--webinar-primary)] opacity-[0.06]"
                >
                  01
                </span>
              </div>
            </div>

            {/* ================= RIGHT CONTENT ================= */}

            <motion.div
              variants={stagger}
              className="relative divide-y divide-[var(--webinar-border)]"
            >
              {validParagraphs.map((paragraph, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  className="group relative grid gap-4 px-7 py-6 transition-colors duration-300 hover:bg-[var(--webinar-surface-alt)] sm:grid-cols-[42px_1fr] sm:px-8"
                >
                  {/* NUMBER */}

                  <div className="flex items-start">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--webinar-border)] text-[9px] font-bold tracking-[0.12em] text-[var(--webinar-secondary)] transition-all duration-300 group-hover:border-[var(--webinar-secondary)] group-hover:bg-[var(--webinar-secondary)] group-hover:text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* TEXT */}

                  <div className="relative pr-8">
                    <p
                      className={`text-sm leading-[1.8] ${
                        index === 0
                          ? "font-medium text-[var(--webinar-text)]"
                          : "text-[var(--webinar-muted-text)]"
                      }`}
                    >
                      {paragraph}
                    </p>

                    {/* Hover arrow */}

                    <span className="absolute right-0 top-1 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      <span className="text-sm text-[var(--webinar-secondary)]">
                        →
                      </span>
                    </span>
                  </div>

                  {/* Hover accent */}

                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 top-0 w-[2px] scale-y-0 bg-[var(--webinar-secondary)] transition-transform duration-300 group-hover:scale-y-100"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
