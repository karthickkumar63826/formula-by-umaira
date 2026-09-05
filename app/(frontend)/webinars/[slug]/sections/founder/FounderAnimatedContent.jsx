"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";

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

export default function FounderAnimatedContent({
  headline,
  intro,
  paragraphs = [],
  achievements = [],
  closing = [],
  takeaways = [],
  image,
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.12,
      }}
      variants={stagger}
    >
      {/* ================= SECTION HEADER ================= */}

      <motion.div
        variants={fadeUp}
        className="grid gap-5 border-b border-[var(--webinar-border)] pb-7 lg:grid-cols-12 lg:items-end lg:gap-10"
      >
        {/* HEADLINE */}

        <div className="lg:col-span-9">
          {headline && (
            <h2 className="max-w-3xl text-2xl font-semibold leading-[1.18] tracking-[-0.04em] text-[var(--webinar-text)] sm:text-3xl lg:text-4xl">
              {headline}
            </h2>
          )}
        </div>
        {/* LABEL */}

        <div className="lg:col-span-3">
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[var(--webinar-secondary)]" />

            <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--webinar-secondary)]">
              Meet Your Mentor
            </span>
          </div>
        </div>
      </motion.div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="relative mt-7">
        {/* ================= MAIN EDITORIAL COMPOSITION ================= */}

        <div className="relative grid gap-0 border border-[var(--webinar-border)] lg:grid-cols-12">
          {/* ================= IMAGE ================= */}

          {image?.imageUrl && (
            <motion.div
              variants={fadeUp}
              className="relative min-h-[420px] overflow-hidden lg:col-span-5 lg:min-h-[620px]"
            >
              <motion.img
                src={image.imageUrl}
                alt={headline || "Founder"}
                initial={{ scale: 1.06 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.2,
                  ease: easing,
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* IMAGE OVERLAY */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

              {/* IMAGE LABEL */}

              <div className="absolute bottom-5 left-5">
                <div className="border border-white/20 bg-black/20 px-4 py-3 backdrop-blur-sm">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-3 w-3 text-[var(--webinar-accent)]" />

                    <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-white">
                      Your Guide
                    </span>
                  </div>
                </div>
              </div>

              {/* VERTICAL ACCENT */}

              <div className="absolute bottom-0 right-0 top-0 w-[3px] bg-[var(--webinar-secondary)]" />
            </motion.div>
          )}

          {/* ================= CONTENT ================= */}

          <motion.div
            variants={stagger}
            className={`relative bg-[var(--webinar-surface)] ${
              image?.imageUrl ? "lg:col-span-7" : "lg:col-span-12"
            }`}
          >
            {/* BACKGROUND TEXT */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-4 select-none text-[5rem] font-bold leading-none tracking-[-0.08em] text-[var(--webinar-primary)] opacity-[0.035] sm:text-[7rem]"
            >
              STORY
            </span>

            {/* ================= INTRO ================= */}

            {intro && (
              <motion.div
                variants={fadeUp}
                className="relative border-b border-[var(--webinar-border)] px-6 py-6 sm:px-8 sm:py-7"
              >
                {/* SMALL LABEL */}

                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-8 bg-[var(--webinar-secondary)]" />

                  <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-[var(--webinar-secondary)]">
                    Meet Your Mentor
                  </span>
                </div>

                {/* INTRO */}

                <p className="max-w-2xl text-lg font-medium leading-[1.55] tracking-[-0.025em] text-[var(--webinar-text)] sm:text-xl">
                  {intro}
                </p>
              </motion.div>
            )}

            {/* ================= STORY ================= */}

            {paragraphs.length > 0 && (
              <motion.div
                variants={stagger}
                className="relative px-6 py-6 sm:px-8"
              >
                <div className="space-y-4">
                  {paragraphs.map((paragraph, index) => (
                    <motion.div
                      key={index}
                      variants={fadeUp}
                      className="grid grid-cols-[22px_1fr] gap-3"
                    >
                      {/* NUMBER */}

                      <span className="pt-1 text-[9px] font-bold tracking-[0.15em] text-[var(--webinar-secondary)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* TEXT */}

                      <p
                        className={`text-sm leading-[1.75] ${
                          index === 0
                            ? "text-[var(--webinar-text)]"
                            : "text-[var(--webinar-muted-text)]"
                        }`}
                      >
                        {paragraph}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ================= ACHIEVEMENTS ================= */}

            {achievements.length > 0 && (
              <motion.div
                variants={fadeUp}
                className="relative border-t border-[var(--webinar-border)] bg-[var(--webinar-surface-alt)] px-6 py-5 sm:px-8"
              >
                {/* HEADER */}

                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center bg-[var(--webinar-primary)] text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>

                  <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-[var(--webinar-secondary)]">
                    Experience & Highlights
                  </span>
                </div>

                {/* ITEMS */}

                <div className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      variants={fadeUp}
                      className="flex items-start gap-3"
                    >
                      <span className="mt-[3px] flex h-4 w-4 shrink-0 items-center justify-center text-[var(--webinar-secondary)]">
                        <span className="h-1.5 w-1.5 bg-current" />
                      </span>

                      <p className="text-[13px] leading-[1.6] text-[var(--webinar-text)]">
                        {achievement}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {(closing.length > 0 || takeaways.length > 0) && (
          <div className="grid border-x border-b border-[var(--webinar-border)] ">
            {/* ================= CLOSING ================= */}

            {closing.length > 0 && (
              <motion.div variants={stagger} className="px-6 py-6  lg:px-8">
                <div className="space-y-4">
                  {closing.map((paragraph, index) => (
                    <motion.p
                      key={index}
                      variants={fadeUp}
                      className={`text-sm leading-[1.8] ${
                        index === 0
                          ? "font-medium text-[var(--webinar-text)]"
                          : "text-[var(--webinar-muted-text)]"
                      }`}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ================= TAKEAWAYS ================= */}
            {takeaways.length > 0 && (
              <motion.div
                variants={fadeUp}
                className="relative overflow-hidden border-t border-[var(--webinar-border)] lg:border-l lg:border-t-0"
                style={{
                  background: `
        linear-gradient(
          135deg,
          var(--webinar-primary) 0%,
          color-mix(in srgb, var(--webinar-primary) 88%, var(--webinar-secondary)) 55%,
          var(--webinar-secondary) 140%
        )
      `,
                }}
              >
                {/* DECORATIVE GRADIENT GLOW */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-30"
                  style={{
                    background: `
          radial-gradient(
            circle at top right,
            var(--webinar-accent),
            transparent 38%
          )
        `,
                  }}
                />

                {/* SUBTLE GRID */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: `
          linear-gradient(
            rgba(255,255,255,0.8) 1px,
            transparent 1px
          ),
          linear-gradient(
            90deg,
            rgba(255,255,255,0.8) 1px,
            transparent 1px
          )
        `,
                    backgroundSize: "32px 32px",
                  }}
                />

                {/* CONTENT */}

                <div className="relative z-10">
                  {/* HEADER */}

                  <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center border border-white/20 bg-white/10">
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--webinar-accent)]" />
                      </span>

                      <div>
                        <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-white/60">
                          The Result
                        </span>

                        <p className="mt-0.5 text-sm font-semibold text-white">
                          What You'll Take Away
                        </p>
                      </div>
                    </div>

                    <span className="text-[9px] font-bold tracking-[0.16em] text-white/40">
                      {String(takeaways.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* TAKEAWAYS */}

                  <motion.div variants={stagger}>
                    {takeaways.map((takeaway, index) => (
                      <motion.div
                        key={index}
                        variants={fadeUp}
                        className="group relative flex items-start gap-4 border-b border-white/10 px-6 py-4 last:border-b-0"
                      >
                        {/* NUMBER */}

                        <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-white/20 bg-white/[0.06] text-[8px] font-bold tracking-[0.1em] text-[var(--webinar-accent)]">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {/* TEXT */}

                        <p className="flex-1 pt-0.5 text-[13px] font-medium leading-[1.65] text-white">
                          {takeaway}
                        </p>

                        {/* ARROW */}

                        <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--webinar-accent)]" />

                        {/* HOVER ACCENT */}

                        <span className="absolute bottom-0 left-0 h-px w-0 bg-[var(--webinar-accent)] transition-all duration-500 group-hover:w-full" />
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
