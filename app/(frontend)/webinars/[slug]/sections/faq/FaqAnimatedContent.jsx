"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const easing = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 14,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easing,
    },
  },
};

const stagger = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

export default function FaqAnimatedContent({ headline, items = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.1,
      }}
      variants={stagger}
      className="relative mx-auto w-full max-w-5xl"
    >
      <motion.div
        variants={fadeUp}
        className="mb-8 flex flex-col justify-between gap-5 border-b border-[var(--webinar-border)] pb-6 sm:mb-10 sm:flex-row sm:items-end sm:pb-8"
      >
        <div>
          <div className="flex items-center gap-2">
            <span className="h-px w-7 bg-[var(--webinar-secondary)]" />
            <span className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-[var(--webinar-primary)]">
              Frequently asked
            </span>
          </div>
          {headline && (
            <h2
              className="mt-4 max-w-3xl text-2xl font-black leading-[1.08] tracking-[-0.04em] text-[var(--webinar-text)] sm:text-3xl lg:text-4xl"
              style={{ textWrap: "balance" }}
            >
              {headline}
            </h2>
          )}
        </div>
        <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--webinar-muted-text)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--webinar-secondary)]" />
          {String(items.length).padStart(2, "0")} answers
        </span>
      </motion.div>

      {items.length > 0 && (
        <motion.div variants={stagger} className="grid gap-3">
          {items.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.article
                key={index}
                variants={fadeUp}
                className={`relative overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[var(--webinar-secondary)] bg-[var(--webinar-surface)] shadow-[0_8px_24px_rgba(15,20,23,0.06)]"
                    : "border-[var(--webinar-border)] bg-[var(--webinar-background)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                  className="flex w-full items-center gap-3 px-4 py-4 text-left sm:gap-5 sm:px-6 sm:py-5"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[10px] font-extrabold tracking-[0.08em] ${
                      isOpen
                        ? "bg-[var(--webinar-primary)] text-[var(--webinar-secondary)]"
                        : "bg-[var(--webinar-surface-alt)] text-[var(--webinar-muted-text)]"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className="flex-1 text-[14px] font-medium leading-[1.45] tracking-[-0.01em] sm:text-[15px]"
                    style={{ color: "var(--webinar-text)" }}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                      isOpen
                        ? "border-[var(--webinar-primary)] bg-[var(--webinar-primary)] text-[var(--webinar-secondary)]"
                        : "border-[var(--webinar-border)] text-[var(--webinar-muted-text)]"
                    }`}
                  >
                    <motion.span
                      animate={{
                        rotate: isOpen ? 45 : 0,
                      }}
                      transition={{
                        duration: 0.2,
                        ease: easing,
                      }}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </motion.span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.3,
                        ease: easing,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="ml-[4.25rem] mr-4 border-t border-[var(--webinar-border)] pb-5 pt-4 sm:ml-[5.5rem] sm:mr-6 sm:pb-6">
                        <p className="max-w-3xl text-sm leading-7 text-[var(--webinar-muted-text)] sm:text-[15px]">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </motion.div>
      )}
    </motion.div>
  );
}
