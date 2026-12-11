"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Check,
  Sparkles,
} from "lucide-react";

const milestones = [
  {
    title: "Know Your Ingredients",
    description: "Understand what goes into your serum and why.",
  },
  {
    title: "Get the Measurements Right",
    description: "Learn the exact quantity of each ingredient.",
  },
  {
    title: "Master the Mixing Process",
    description: "Learn the correct order and mixing techniques.",
  },
  {
    title: "Create Your Own Serum",
    description: "Make your Fast Whitening Serum with live guidance.",
  },
  {
    title: "Formulate Independently",
    description: "Learn to prepare the same serum on your own.",
  },
  {
    title: "Earn Your Certificate",
    description: "Receive your Course Completion Certificate.",
  },
  {
    title: "Start Your Brand Journey",
    description:
      "Take your first step towards creating your own cosmetic products and building a brand.",
  },
];

export default function LearningMilestonesSection() {
  return (
    <section
      id="curriculum"
      className="scroll-mt-32 relative overflow-hidden border-y border-[var(--webinar-border)] bg-[var(--webinar-background)] px-5 py-16 sm:px-8 sm:py-20 lg:py-24"
    >
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "radial-gradient(var(--webinar-primary) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--webinar-primary)]">
            What You Will Learn
          </p>
          <h2 className="mt-4 text-3xl font-black leading-tight text-[var(--webinar-text)] sm:text-3xl lg:text-4xl">
            From Raw Materials to Your First Creation
          </h2>
        </motion.div>

        <div className="mt-12">
          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {milestones.map((item, index) => {
              const isLast = index === milestones.length - 1;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="relative flex min-h-[230px] flex-col rounded-2xl border border-[var(--webinar-border)] bg-[var(--webinar-surface)] p-5 shadow-[0_4px_15px_rgba(0,0,0,0.04)] transition-shadow duration-300 hover:shadow-[0_12px_28px_rgba(0,0,0,0.09)] sm:p-6"
                >
                  {/* Timeline header */}
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black tracking-tighter text-[var(--webinar-secondary)]/25">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--webinar-secondary)]/10 text-[var(--webinar-secondary)]">
                      {isLast ? (
                        <ArrowUpRight size={19} />
                      ) : (
                        <Check size={19} />
                      )}
                    </span>
                  </div>

                  {/* Milestone content */}
                  <div className="mt-5">
                    <h3 className="text-lg font-extrabold leading-snug text-[var(--webinar-text)]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-[var(--webinar-muted-text)]">
                      {item.description}
                    </p>
                  </div>

                  {/* Progress indicator */}
                  <div className="mt-auto flex items-center gap-2 pt-6">
                    <span className="h-2 w-2 rounded-full bg-[var(--webinar-secondary)]" />
                    <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[var(--webinar-muted-text)]">
                      {isLast ? "Final milestone" : `Stage ${index + 1}`}
                    </span>
                  </div>

                  {/* Arrow pointing to next milestone */}
                  {!isLast && (
                    <>
                      {/* Desktop arrow */}
                      <div className="absolute -right-[21px] top-1/2 z-10 hidden -translate-y-1/2 lg:flex">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--webinar-secondary)]/30 bg-[var(--webinar-surface)] text-[var(--webinar-secondary)] shadow-sm">
                          <ArrowRight size={16} strokeWidth={2.5} />
                        </div>
                      </div>

                      {/* Mobile / tablet downward arrow */}
                      <div className="absolute -bottom-[29px] left-1/2 z-10 flex -translate-x-1/2 items-center justify-center text-[var(--webinar-secondary)] lg:hidden">
                        <ArrowDown size={21} strokeWidth={2.5} />
                      </div>
                    </>
                  )}
                </motion.article>
              );
            })}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: 0.15,
                ease: "easeOut",
              }}
              className="relative mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#101820] px-6 py-8 text-center shadow-[0_12px_35px_rgba(0,0,0,0.16)] sm:px-10 sm:py-9"
            >
              <p className="mt-3 max-w-lg text-sm leading-7 text-white">
                From understanding the ingredients to creating your very own
                serum, every step brings you closer to becoming a confident
                formulator.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
