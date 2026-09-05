"use client";

import { motion } from "framer-motion";
import { ArrowRight, Minus } from "lucide-react";

const easing = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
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

export default function WhyAnimatedContent({
  headline,
  intro = [],
  problem = {},
}) {
  const validIntro = intro.filter(Boolean);

  const validParagraphs = problem.paragraphs?.filter(Boolean) || [];

  const validRequirements = problem.requirements?.filter(Boolean) || [];

  const hasProblem =
    problem.headline ||
    validParagraphs.length > 0 ||
    validRequirements.length > 0 ||
    problem.closingText;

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
      {/* ================= BACKGROUND WORD ================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-0 select-none overflow-hidden"
      >
        <span className="block text-[6rem] font-bold uppercase leading-none tracking-[-0.08em] text-[var(--webinar-primary)] opacity-[0.065] sm:text-[9rem] lg:text-[12rem]">
          WHY
        </span>
      </div>

      {/* ================= HEADER ================= */}

      <motion.div variants={fadeUp} className="relative z-10 max-w-4xl">
        <div className="flex items-center gap-4">
          <span className="h-px w-12 bg-[var(--webinar-secondary)]" />

          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--webinar-secondary)]">
            The Bigger Picture
          </span>
        </div>

        {headline && (
          <h2 className="mt-6 text-3xl font-semibold leading-[1.05] tracking-[-0.05em] text-[var(--webinar-text)] sm:text-3xl lg:text-4xl">
            {headline}
          </h2>
        )}
      </motion.div>

      {/* ================= MAIN LAYOUT ================= */}

      <div className="relative z-10 mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* ================= LEFT NARRATIVE ================= */}

        {validIntro.length > 0 && (
          <motion.div variants={stagger} className="lg:col-span-5">
            <div className="max-w-xl">
              {validIntro.map((paragraph, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  className="group relative border-b border-[var(--webinar-border)] py-6 first:pt-0"
                >
                  <div className="flex gap-5">
                    {/* Index */}

                    <span className="pt-1 text-[10px] font-bold tracking-[0.15em] text-[var(--webinar-secondary)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p className="text-[15px] leading-[1.9] text-[var(--webinar-muted-text)] sm:text-base">
                      {paragraph}
                    </p>
                  </div>

                  {/* Hover accent */}

                  <div className="absolute bottom-0 left-0 h-px w-0 bg-[var(--webinar-secondary)] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ================= RIGHT FEATURE BLOCK ================= */}

        {hasProblem && (
          <motion.div variants={fadeUp} className="relative lg:col-span-7">
            {/* Offset accent */}

            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 hidden h-full w-full border border-[var(--webinar-border)] lg:block"
            />

            <div
              className="relative overflow-hidden px-7 py-8 sm:px-10 sm:py-12"
              style={{
                background: `
                  linear-gradient(
                    135deg,
                    var(--webinar-primary) 0%,
                    var(--webinar-secondary) 100%
                  )
                `,
              }}
            >
              {/* ================= DECORATIVE ELEMENTS ================= */}

              <div
                aria-hidden="true"
                className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10"
              />

              <div
                aria-hidden="true"
                className="absolute -bottom-32 -left-24 h-72 w-72 rounded-full border border-white/10"
              />

              <div
                aria-hidden="true"
                className="absolute right-[20%] top-0 h-full w-px bg-white/10"
              />

              {/* ================= LABEL ================= */}

              <div className="relative">
                <motion.div
                  variants={fadeUp}
                  className="flex items-center gap-3"
                >
                  <span className="h-2 w-2 rounded-full bg-[var(--webinar-accent)]" />

                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/60">
                    The Challenge
                  </span>
                </motion.div>

                {/* ================= HEADLINE ================= */}

                {problem.headline && (
                  <motion.h3
                    variants={fadeUp}
                    className="mt-7 max-w-2xl text-2xl font-semibold leading-[1.15] tracking-[-0.035em] text-white sm:text-3xl lg:text-4xl"
                  >
                    {problem.headline}
                  </motion.h3>
                )}

                {/* ================= PARAGRAPHS ================= */}

                {validParagraphs.length > 0 && (
                  <motion.div
                    variants={stagger}
                    className="mt-8 max-w-2xl space-y-5"
                  >
                    {validParagraphs.map((paragraph, index) => (
                      <motion.p
                        key={index}
                        variants={fadeUp}
                        className="text-sm leading-[1.85] text-white/70 sm:text-base"
                      >
                        {paragraph}
                      </motion.p>
                    ))}
                  </motion.div>
                )}

                {/* ================= ROADBLOCKS ================= */}

                {validRequirements.length > 0 && (
                  <motion.div variants={fadeUp} className="mt-10">
                    <div className="flex items-center gap-4">
                      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/50">
                        What holds you back
                      </span>

                      <div className="h-px flex-1 bg-white/15" />
                    </div>

                    <div className="mt-5">
                      {validRequirements.map((requirement, index) => (
                        <motion.div
                          key={index}
                          initial={{
                            opacity: 0,
                            x: 20,
                          }}
                          whileInView={{
                            opacity: 1,
                            x: 0,
                          }}
                          viewport={{
                            once: true,
                          }}
                          transition={{
                            duration: 0.5,
                            delay: index * 0.08,
                            ease: easing,
                          }}
                          className="group flex items-center gap-4 border-b border-white/10 py-4 last:border-none"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 text-[9px] font-bold text-white/70">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <p className="text-sm leading-relaxed text-white/75">
                            {requirement}
                          </p>

                          <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white/70" />
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ================= CLOSING ================= */}

                {problem.closingText && (
                  <motion.div
                    variants={fadeUp}
                    className="mt-10 border-t border-white/15 pt-7"
                  >
                    <div className="flex gap-4">
                      <Minus className="mt-2 h-4 w-4 shrink-0 text-[var(--webinar-accent)]" />

                      <p className="max-w-xl text-base font-medium leading-[1.7] text-white">
                        {problem.closingText}
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
