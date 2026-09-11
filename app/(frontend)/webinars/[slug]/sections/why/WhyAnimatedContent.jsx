"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const easing = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 18,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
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

export default function WhyAnimatedContent({ headline, intro = [] }) {
  const validIntro = intro.filter(Boolean);

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.15,
      }}
      variants={stagger}
      className="relative mx-auto w-full max-w-5xl px-4 sm:px-6"
    >
      {/* Headline */}
      {headline && (
        <motion.h2
          variants={fadeUp}
          className="mx-auto w-full max-w-none px-0 text-left text-2xl font-semibold leading-[1.08] tracking-[-0.045em] text-[var(--webinar-text)] sm:text-3xl lg:max-w-3xl lg:text-center lg:text-4xl"
        >
          {headline}
        </motion.h2>
      )}

      {/* Answer Label */}
      {validIntro.length > 0 && (
        <motion.div
          variants={fadeUp}
          className="mx-auto mt-7 flex max-w-3xl items-center gap-2"
        >
          <div
            className="h-px flex-1"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--webinar-border))",
            }}
          />

          <span
            className="shrink-0 text-[8px] font-bold uppercase tracking-[0.25em]"
            style={{
              color: "var(--webinar-secondary)",
            }}
          >
            Here is why
          </span>

          <div
            className="h-px flex-1"
            style={{
              background:
                "linear-gradient(90deg, var(--webinar-border), transparent)",
            }}
          />
        </motion.div>
      )}

      {/* Intro */}
      {validIntro.length > 0 && (
        <motion.div variants={stagger} className="mx-auto mt-2 max-w-3xl">
          {validIntro.map((paragraph, index) => (
            <IntroItem key={index} paragraph={paragraph} index={index} />
          ))}
        </motion.div>
      )}
    </motion.section>
  );
}

function IntroItem({ paragraph, index }) {
  return (
    <motion.article
      variants={fadeUp}
      className="group relative border-b py-4 first:pt-3 last:border-b-0 sm:py-5"
      style={{
        borderColor: "var(--webinar-border)",
      }}
    >
      <div className="flex items-start gap-4 sm:gap-6">
        {/* Number */}
        <span
          className="mt-1 shrink-0 text-[9px] font-bold tracking-[0.18em]"
          style={{
            color: "var(--webinar-secondary)",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Text */}
        <p
          className="flex-1 text-[14px] leading-[1.65] sm:text-[15px]"
          style={{
            color:
              index === 0 ? "var(--webinar-text)" : "var(--webinar-muted-text)",
          }}
        >
          {paragraph}
        </p>

        {/* Arrow */}
        <ArrowUpRight
          className="mt-0.5 hidden h-3.5 w-3.5 shrink-0 opacity-20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-70 sm:block"
          style={{
            color: "var(--webinar-secondary)",
          }}
        />
      </div>

      {/* Hover accent */}
      <span
        className="absolute bottom-0 left-0 h-px w-0 transition-all duration-300 group-hover:w-12"
        style={{
          background:
            "linear-gradient(90deg, var(--webinar-secondary), var(--webinar-accent))",
        }}
      />
    </motion.article>
  );
}
