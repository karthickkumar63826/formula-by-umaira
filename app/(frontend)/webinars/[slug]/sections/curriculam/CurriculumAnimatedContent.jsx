"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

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

export default function CurriculumAnimatedContent({ headline, items = [] }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.1,
      }}
      variants={stagger}
      className="relative"
    >
      {/* ================= BACKGROUND WORD ================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 right-0 select-none overflow-hidden"
      >
        <span className="block text-[4.5rem] font-bold uppercase leading-none tracking-[-0.08em] text-[var(--webinar-primary)] opacity-[0.055] sm:text-[7rem] lg:text-[10rem]">
          CURRICULUM
        </span>
      </div>

      {/* ================= HEADER ================= */}

      <motion.div
        variants={fadeUp}
        className="relative z-10 grid gap-5 border-b border-[var(--webinar-border)] pb-7 lg:grid-cols-12 lg:gap-10"
      >
        {/* LABEL */}

        {/* HEADLINE */}

        <div className="lg:col-span-8">
          {headline && (
            <h2 className="max-w-3xl text-2xl font-semibold leading-[1.15] tracking-[-0.04em] text-[var(--webinar-text)] sm:text-3xl lg:text-4xl">
              {headline}
            </h2>
          )}
        </div>

        <div className="lg:col-span-3">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--webinar-secondary)]" />

            <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--webinar-secondary)]">
              The Curriculum
            </span>
          </div>
        </div>
      </motion.div>

      {/* ================= CURRICULUM ================= */}

      <motion.div variants={stagger} className="relative z-10 mt-2">
        {items.map((item, index) => {
          const points = item.points?.filter(Boolean) || [];

          return (
            <motion.article
              key={index}
              variants={fadeUp}
              className="group relative grid gap-5 border-b border-[var(--webinar-border)] py-6 sm:py-7 lg:grid-cols-[180px_1fr] lg:gap-8"
            >
              {item.imageUrl && <img src={item.imageUrl} alt={item.title} className="aspect-[4/3] w-full rounded-xl border border-[var(--webinar-border)] object-cover" />}
              <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
                {/* ================= MODULE NUMBER ================= */}

                <div className="lg:col-span-1">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-[var(--webinar-secondary)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="h-px w-7 bg-[var(--webinar-border)] transition-all duration-500 group-hover:w-12 group-hover:bg-[var(--webinar-secondary)]" />
                  </div>
                </div>

                {/* ================= MAIN CONTENT ================= */}

                <div className="lg:col-span-6">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <h3 className="text-lg font-semibold leading-[1.3] tracking-[-0.025em] text-[var(--webinar-text)] sm:text-xl">
                        {item.title}
                      </h3>
                    </div>

                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[var(--webinar-border)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--webinar-secondary)]" />
                  </div>

                  {item.description && (
                    <p className="mt-3 max-w-xl text-sm leading-[1.75] text-[var(--webinar-muted-text)]">
                      {item.description}
                    </p>
                  )}
                  {points.length > 0 && (
                    <div className="">
                      <ul className="mt-3 space-y-2.5">
                        {points.map((point, pointIndex) => (
                          <li
                            key={pointIndex}
                            className="flex items-start gap-3"
                          >
                            <span className="mt-[3px] flex h-4 w-4 shrink-0 items-center justify-center border border-[var(--webinar-border)] text-[var(--webinar-secondary)]">
                              <Check className="h-2.5 w-2.5" />
                            </span>

                            <span className="text-[13px] leading-[1.6] text-[var(--webinar-muted-text)]">
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-px w-0 bg-[var(--webinar-secondary)] transition-all duration-700 group-hover:w-full" />
            </motion.article>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
