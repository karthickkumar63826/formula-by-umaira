"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, ArrowRight } from "lucide-react";

const easing = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.8,
      ease: easing,
    },
  },
};

const stagger = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function StoryAnimatedContent({
  headline,
  paragraphs = [],
  framework = {},
}) {
  const validParagraphs = paragraphs.filter(Boolean);

  const validFrameworkParagraphs = framework.paragraphs?.filter(Boolean) || [];

  const hasFramework =
    framework.headline ||
    validFrameworkParagraphs.length > 0 ||
    framework.highlight;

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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-0 select-none overflow-hidden"
      >
        <span className="block text-[5rem] font-bold uppercase leading-none tracking-[-0.08em] text-[var(--webinar-primary)] opacity-[0.06] sm:text-[8rem] lg:text-[11rem]">
          STORY
        </span>
      </div>

      {/* ================= HEADER ================= */}

      <motion.div
        variants={fadeUp}
        className="relative z-10 ml-auto max-w-4xlt"
      >
        <div className="flex items-center justify-end gap-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--webinar-secondary)]">
            The Story
          </span>

          <span className="h-px w-12 bg-[var(--webinar-secondary)]" />
        </div>

        {headline && (
          <h2 className="mt-6 text-2xl font-semibold leading-[1.15] tracking-[-0.04em] text-[var(--webinar-text)] sm:text-3xl lg:text-4xl">
            {headline}
          </h2>
        )}
      </motion.div>

      {/* ================= MAIN LAYOUT ================= */}

      <div className="relative z-10 mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* ================= LEFT STORY ================= */}

        {validParagraphs.length > 0 && (
          <motion.div variants={stagger} className="lg:col-span-4 ">
            <div className="max-w-xl">
              {validParagraphs.map((paragraph, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  className="group relative border-b border-[var(--webinar-border)] py-6 first:pt-0"
                >
                  <div className="flex gap-5">
                    {/* NUMBER */}

                    <span className="pt-1 text-[10px] font-bold tracking-[0.15em] text-[var(--webinar-secondary)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* TEXT */}

                    <p
                      className={`text-sm leading-[1.9] sm:text-[15px] ${
                        index === 0
                          ? "font-medium text-[var(--webinar-text)]"
                          : "text-[var(--webinar-muted-text)]"
                      }`}
                    >
                      {paragraph}
                    </p>
                  </div>

                  {/* HOVER ACCENT */}

                  <div className="absolute bottom-0 left-0 h-px w-0 bg-[var(--webinar-secondary)] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ================= RIGHT FRAMEWORK ================= */}

        {hasFramework && (
          <motion.div variants={fadeUp} className="relative lg:col-span-8">
            {/* OUTER FRAME */}

            <div className="relative border border-[var(--webinar-border)]">
              {/* TOP SECTION */}

              <div className="relative overflow-hidden bg-[var(--webinar-surface)]">
                {/* DECORATIVE GRID */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.065]"
                  style={{
                    backgroundImage: `
              linear-gradient(
                var(--webinar-primary) 1px,
                transparent 1px
              ),
              linear-gradient(
                90deg,
                var(--webinar-primary) 1px,
                transparent 1px
              )
            `,
                    backgroundSize: "32px 32px",
                  }}
                />

                {/* TOP ACCENT */}

                <div className="relative flex items-center justify-between border-b border-[var(--webinar-border)] px-6 py-4 sm:px-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--webinar-surface-alt)]">
                      <Sparkles className="h-3.5 w-3.5 text-[var(--webinar-secondary)]" />
                    </span>

                    <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--webinar-muted-text)]">
                      The Framework
                    </span>
                  </div>

                  <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--webinar-secondary)]">
                    Core Insight
                  </span>
                </div>

                {/* MAIN CONTENT */}

                <div className="relative px-6 py-8 sm:px-8 sm:py-10">
                  {/* HEADLINE */}

                  {framework.headline && (
                    <motion.h3
                      variants={fadeUp}
                      className="max-w-2xl text-xl font-semibold leading-[1.3] tracking-[-0.025em] text-[var(--webinar-text)] sm:text-2xl"
                    >
                      {framework.headline}
                    </motion.h3>
                  )}

                  {/* DIVIDER */}

                  <div className="mt-6 flex items-center gap-3">
                    <span className="h-px w-10 bg-[var(--webinar-secondary)]" />

                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--webinar-accent)]" />

                    <span className="h-px flex-1 bg-[var(--webinar-border)]" />
                  </div>

                  {/* PARAGRAPHS */}

                  {validFrameworkParagraphs.length > 0 && (
                    <motion.div
                      variants={stagger}
                      className="mt-7 max-w-2xl space-y-5"
                    >
                      {validFrameworkParagraphs.map((paragraph, index) => (
                        <motion.div
                          key={index}
                          variants={fadeUp}
                          className="grid grid-cols-[28px_1fr] gap-3"
                        >
                          {/* NUMBER */}

                          <span className="pt-1 text-[9px] font-bold tracking-[0.15em] text-[var(--webinar-secondary)]">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          {/* TEXT */}

                          <p className="text-sm leading-[1.85] text-[var(--webinar-muted-text)]">
                            {paragraph}
                          </p>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            {/* OFFSET DETAIL */}

            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 hidden h-full w-full border border-[var(--webinar-border)] lg:block"
            />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
