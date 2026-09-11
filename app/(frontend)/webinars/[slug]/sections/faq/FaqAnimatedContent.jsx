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
      {/* HEADER */}

      <motion.div
        variants={fadeUp}
        className="mb-6 flex flex-col gap-3 sm:mb-8"
      >
        {/* Label */}

        <div className="flex items-center gap-2">
          <span
            className="h-px w-6"
            style={{
              background: "var(--webinar-secondary)",
            }}
          />

          <span
            className="text-[8px] font-bold uppercase tracking-[0.26em]"
            style={{
              color: "var(--webinar-secondary)",
            }}
          >
            Frequently asked
          </span>
        </div>

        {/* Headline */}

        {headline && (
          <h2
            className="max-w-3xl text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-3xl lg:text-4xl"
            style={{
              color: "var(--webinar-text)",
              textWrap: "balance",
            }}
          >
            {headline}
          </h2>
        )}
      </motion.div>

      {/* FAQ LIST */}

      {items.length > 0 && (
        <motion.div
          variants={stagger}
          className="border-t"
          style={{
            borderColor: "var(--webinar-border)",
          }}
        >
          {items.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.article
                key={index}
                variants={fadeUp}
                className="relative border-b"
                style={{
                  borderColor: "var(--webinar-border)",
                }}
              >
                {/* QUESTION */}

                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-3 py-3.5 text-left sm:gap-4 sm:py-4"
                >
                  {/* Number */}

                  <span
                    className="w-6 shrink-0 text-[9px] font-semibold tracking-[0.12em]"
                    style={{
                      color: isOpen
                        ? "var(--webinar-secondary)"
                        : "var(--webinar-muted-text)",
                      opacity: isOpen ? 1 : 0.5,
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Question */}

                  <span
                    className="flex-1 text-[14px] font-medium leading-[1.45] tracking-[-0.01em] sm:text-[15px]"
                    style={{
                      color: isOpen
                        ? "var(--webinar-primary)"
                        : "var(--webinar-text)",
                    }}
                  >
                    {item.question}
                  </span>

                  {/* Plus */}

                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border"
                    style={{
                      borderColor: isOpen
                        ? "var(--webinar-secondary)"
                        : "var(--webinar-border)",
                      color: isOpen
                        ? "var(--webinar-secondary)"
                        : "var(--webinar-muted-text)",
                    }}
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

                {/* ANSWER */}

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
                        duration: 0.3,
                        ease: easing,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4 pl-9 pr-10 sm:pb-5 sm:pl-10">
                        <p
                          className="max-w-2xl text-[13px] leading-[1.7] sm:text-sm"
                          style={{
                            color: "var(--webinar-muted-text)",
                          }}
                        >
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
