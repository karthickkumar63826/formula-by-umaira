"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, MessageCircleQuestion, ArrowUpRight } from "lucide-react";

const easing = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: easing,
    },
  },
};

const stagger = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.08,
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
      className="relative"
    >
      {/* ================= HEADER ================= */}

      <motion.div
        variants={fadeUp}
        className="grid gap-7 border-b border-[var(--webinar-border)] pb-7 lg:grid-cols-12 lg:items-end lg:gap-12"
      >
        {/* HEADLINE */}

        <div className="lg:col-span-7">
          {headline && (
            <h2 className="max-w-3xl text-2xl font-semibold leading-[1.15] tracking-[-0.04em] text-[var(--webinar-text)] sm:text-3xl lg:text-4xl">
              {headline}
            </h2>
          )}
        </div>

        {/* LABEL */}

        <div className="lg:col-span-3">
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[var(--webinar-secondary)]" />

            <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--webinar-secondary)]">
              FAQ
            </span>
          </div>
        </div>
      </motion.div>

      {/* ================= FAQ ================= */}

      {items.length > 0 && (
        <motion.div
          variants={stagger}
          className="mt-2 border-t border-[var(--webinar-border)]"
        >
          {items.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.article
                key={index}
                variants={fadeUp}
                className={`group relative border-b border-[var(--webinar-border)] transition-colors duration-300 ${
                  isOpen
                    ? "bg-[var(--webinar-surface)]"
                    : "bg-transparent hover:bg-[var(--webinar-surface-alt)]"
                }`}
              >
                {/* ================= QUESTION ================= */}

                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="relative grid w-full grid-cols-[48px_1fr_auto] items-start gap-4 px-1 py-5 text-left sm:grid-cols-[64px_1fr_auto] sm:gap-5 sm:py-6"
                >
                  {/* NUMBER */}

                  <div className="relative">
                    <span
                      className={`block text-[1.65rem] font-semibold leading-none tracking-[-0.05em] transition-all duration-300 sm:text-3xl ${
                        isOpen
                          ? "text-[var(--webinar-secondary)]"
                          : "text-[var(--webinar-border)] group-hover:text-[var(--webinar-muted-text)]"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* ACTIVE LINE */}

                    <motion.span
                      animate={{
                        scaleY: isOpen ? 1 : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{
                        duration: 0.3,
                        ease: easing,
                      }}
                      className="absolute -left-1 top-8 h-8 w-px origin-top bg-[var(--webinar-secondary)] sm:top-10"
                    />
                  </div>

                  {/* QUESTION CONTENT */}

                  <div className="min-w-0 pt-[1px]">
                    <span
                      className={`block max-w-3xl text-[15px] font-medium leading-[1.5] tracking-[-0.02em] transition-colors duration-300 sm:text-base lg:text-[17px] ${
                        isOpen
                          ? "text-[var(--webinar-primary)]"
                          : "text-[var(--webinar-text)]"
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>

                  {/* PLUS BUTTON */}

                  <motion.div
                    animate={{
                      backgroundColor: isOpen
                        ? "var(--webinar-primary)"
                        : "transparent",
                    }}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors duration-300 ${
                      isOpen
                        ? "border-[var(--webinar-primary)] text-white"
                        : "border-[var(--webinar-border)] text-[var(--webinar-secondary)] group-hover:border-[var(--webinar-secondary)]"
                    }`}
                  >
                    <motion.div
                      animate={{
                        rotate: isOpen ? 45 : 0,
                      }}
                      transition={{
                        duration: 0.25,
                        ease: easing,
                      }}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.div>
                  </motion.div>
                </button>

                {/* ================= ANSWER ================= */}

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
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
                        duration: 0.4,
                        ease: easing,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pl-[64px] pr-2 sm:pl-[84px] sm:pr-6">
                        {/* ANSWER CONTAINER */}

                        <div className="relative max-w-3xl ">
                          {/* LABEL */}
                          {/* TEXT */}

                          <p className="text-sm leading-[1.85] text-[var(--webinar-muted-text)] sm:text-[15px]">
                            {item.answer}
                          </p>

                          {/* DECORATION */}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* LEFT ACTIVE ACCENT */}

                <motion.div
                  animate={{
                    opacity: isOpen ? 1 : 0,
                    scaleY: isOpen ? 1 : 0,
                  }}
                  transition={{
                    duration: 0.35,
                    ease: easing,
                  }}
                  className="absolute bottom-0 left-0 top-0 w-[2px] origin-top bg-[var(--webinar-secondary)]"
                />
              </motion.article>
            );
          })}
        </motion.div>
      )}
    </motion.div>
  );
}
