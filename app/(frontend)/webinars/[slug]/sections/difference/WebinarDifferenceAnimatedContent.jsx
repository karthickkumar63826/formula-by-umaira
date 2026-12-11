"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const easing = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 28,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.75,
      ease: easing,
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -25,
  },

  visible: {
    opacity: 1,
    x: 0,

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
      staggerChildren: 0.12,
    },
  },
};

export default function WebinarDifferenceAnimatedContent({
  headline,
  paragraphs = [],
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
      variants={stagger}
      className="relative"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* ================= LEFT SIDE ================= */}

        <motion.div variants={fadeLeft} className="lg:col-span-5">
          {/* LABEL */}

          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--webinar-accent)]" />

            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-white/60">
              What Makes It Different
            </span>
          </div>

          {/* HEADLINE */}

          {headline && (
            <h2 className="mt-6 max-w-xl text-2xl font-semibold leading-[1.15] tracking-[-0.04em] text-white sm:text-3xl lg:text-[2.4rem]">
              {headline}
            </h2>
          )}

          {/* SMALL DESCRIPTION */}

          <div className="mt-8 flex items-start gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.08]">
              <ArrowUpRight className="h-4 w-4 text-[var(--webinar-accent)]" />
            </span>

            <p className="max-w-sm text-sm leading-[1.8] text-white/60">
              A different approach designed to make the learning experience
              clearer, simpler, and easier to apply.
            </p>
          </div>
        </motion.div>

        {/* ================= RIGHT SIDE ================= */}

        {paragraphs.length > 0 && (
          <motion.div variants={stagger} className="relative lg:col-span-7">
            {/* TOP LINE */}

            <div className="mb-5 flex items-center gap-4">
              <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/40">
                The Difference
              </span>

              <span className="h-px flex-1 bg-white/15" />
            </div>

            {/* CONTENT */}

            <div className="border-y border-white/15">
              {paragraphs.map((paragraph, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  className="group relative grid grid-cols-[42px_1fr_auto] gap-4 border-b border-white/10 py-6 last:border-b-0 sm:grid-cols-[52px_1fr_auto] sm:gap-5"
                >
                  {/* NUMBER */}

                  <span className="pt-0.5 text-[10px] font-bold tracking-[0.16em] text-[var(--webinar-accent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* TEXT */}

                  <p
                    className={`text-sm leading-[1.85] transition-colors duration-300 sm:text-[15px] ${
                      index === 0
                        ? "font-medium text-white"
                        : "text-white/65 group-hover:text-white/90"
                    }`}
                  >
                    {paragraph}
                  </p>

                  {/* ARROW */}

                  <span className="mt-1 flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-white/30 transition-all duration-300 group-hover:border-white/25 group-hover:bg-white/[0.08] group-hover:text-[var(--webinar-accent)]">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </motion.div>
              ))}
            </div>

            {/* BOTTOM DETAIL */}

            <motion.div
              variants={fadeUp}
              className="mt-6 flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--webinar-accent)]" />

                <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/40">
                  Built differently
                </span>
              </div>

              <span className="text-[9px] font-bold tracking-[0.18em] text-white/30">
                {String(paragraphs.length).padStart(2, "0")} POINTS
              </span>
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
