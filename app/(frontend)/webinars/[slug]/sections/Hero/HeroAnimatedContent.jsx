"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  Sparkles,
  ArrowDownRight,
  Circle,
} from "lucide-react";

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
      duration: 0.75,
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

export default function HeroAnimatedContent({
  tagline,
  headline,
  subheadline,
  emotionalText,
  image,
  webinar,
}) {
  const formattedDate = webinar.startAt
    ? new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      }).format(new Date(webinar.startAt))
    : null;

  const price =
    webinar.price && Number(webinar.price) > 0
      ? `${Number(webinar.price).toLocaleString("en-IN")}`
      : "Free";

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger}
      className="relative"
    >
      {/* =====================================================
          TOP INFORMATION BAR
      ===================================================== */}

      <motion.div
        variants={fadeUp}
        className="flex items-center justify-between border-b border-[var(--webinar-border)] pb-5"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center border border-[var(--webinar-border)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--webinar-secondary)]" />
          </span>

          <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--webinar-secondary)]">
            {tagline || "Online Masterclass"}
          </span>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--webinar-accent)]" />

          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--webinar-muted-text)]">
            Formula By Umaira
          </span>
        </div>
      </motion.div>

      {/* =====================================================
          MAIN HERO
      ===================================================== */}

      <div className="relative pt-10 sm:pt-12 ">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* =====================================================
              LEFT CONTENT
          ===================================================== */}

          <div className="relative z-10 lg:col-span-8">
            {/* SMALL EYEBROW */}

            {/* HEADLINE */}

            {headline && (
              <motion.h1
                variants={fadeUp}
                className="mt-6 max-w-4xl text-[2.55rem] font-semibold leading-[1.02] tracking-[-0.055em] text-[var(--webinar-text)] sm:text-4xl "
              >
                {headline}
              </motion.h1>
            )}

            {/* CONTENT AREA */}

            <motion.div variants={fadeUp} className="mt-8 max-w-2xl">
              {subheadline && (
                <p className="text-sm leading-[1.9] text-[var(--webinar-muted-text)] sm:text-base">
                  {subheadline}
                </p>
              )}

              {/* EMOTIONAL QUOTE */}

              {emotionalText && (
                <div className="relative mt-8 pl-5">
                  <span className="absolute bottom-0 left-0 top-0 w-[2px] bg-[var(--webinar-secondary)]" />

                  <p className="max-w-xl text-sm leading-[1.8] text-[var(--webinar-text)] sm:text-[15px]">
                    {emotionalText}
                  </p>
                </div>
              )}
            </motion.div>

            {/* =====================================================
                META INFORMATION
            ===================================================== */}

            <motion.div variants={fadeUp} className="relative mt-10">
              {/* INFORMATION BAR */}

              <div className="relative overflow-hidden ">
                <div className="flex flex-col sm:flex-row">
                  {formattedDate && (
                    <>
                      <HeroMeta
                        icon={<CalendarDays className="h-4 w-4" />}
                        label="Date"
                        value={formattedDate}
                      />

                      <div className="mx-5 h-px bg-[var(--webinar-border)] sm:mx-0 sm:my-5 sm:h-auto sm:w-px" />
                    </>
                  )}

                  {webinar.durationMinutes && (
                    <>
                      <HeroMeta
                        icon={<Clock3 className="h-4 w-4" />}
                        label="Duration"
                        value={`${webinar.durationMinutes} Minutes`}
                      />

                      <div className="mx-5 h-px bg-[var(--webinar-border)] sm:mx-0 sm:my-5 sm:h-auto sm:w-px" />
                    </>
                  )}

                  <HeroMeta
                    icon={"₹"}
                    label="Investment"
                    value={price}
                    featured
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* =====================================================
              RIGHT VISUAL
          ===================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.25,
              ease: easing,
            }}
            className="relative lg:col-span-4"
          >
            {/* BACK OFFSET FRAME */}

            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 h-full w-full border border-[var(--webinar-border)]"
            />

            {/* SIDE LABEL */}

            <div className="absolute -right-3 top-10 z-20 hidden lg:block">
              <span
                className="block text-[9px] font-bold uppercase tracking-[0.28em] text-[var(--webinar-secondary)]"
                style={{
                  writingMode: "vertical-rl",
                }}
              >
                MASTERCLASS SERIES
              </span>
            </div>

            {/* IMAGE CONTAINER */}

            <div className="relative overflow-hidden bg-[var(--webinar-image-background)]">
              {/* TOP LABEL */}

              <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between border-b border-white/15 bg-black/10 px-5 py-4 backdrop-blur-sm">
                <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/80">
                  Live Experience
                </span>

                <span className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.16em] text-white/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--webinar-accent)]" />
                  Online
                </span>
              </div>

              {image?.imageUrl ? (
                <motion.img
                  src={image.imageUrl}
                  alt={headline || webinar.title}
                  initial={{
                    scale: 1.08,
                  }}
                  animate={{
                    scale: 1,
                  }}
                  transition={{
                    duration: 1.4,
                    ease: easing,
                  }}
                  className="aspect-[4/5] w-full object-cover"
                />
              ) : (
                <div className="aspect-[4/5] w-full bg-[var(--webinar-image-background)]" />
              )}

              {/* IMAGE OVERLAY */}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent px-6 pb-6 pt-20">
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/50">
                      Designed For
                    </span>

                    <p className="mt-2 text-sm font-medium text-white">
                      Practical Learning
                    </p>
                  </div>

                  <span className="flex h-9 w-9 items-center justify-center border border-white/20 bg-white/10 backdrop-blur-sm">
                    <ArrowDownRight className="h-4 w-4 text-white" />
                  </span>
                </div>
              </div>
            </div>

            {/* BOTTOM VISUAL DETAIL */}

            <div className="mt-4 flex items-center gap-4">
              <span className="h-px flex-1 bg-[var(--webinar-border)]" />

              <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-[var(--webinar-muted-text)]">
                Scroll To Explore
              </span>

              <span className="h-px w-8 bg-[var(--webinar-secondary)]" />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

/* =====================================================
   HERO META ITEM — EDITORIAL STRIP
===================================================== */
function HeroMeta({ icon, label, value, featured = false }) {
  return (
    <div className="relative flex flex-1 items-center gap-4 px-5 py-5 sm:px-2 sm:py-6">
      {icon && (
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            featured
              ? "bg-[var(--webinar-accent)] text-[var(--webinar-primary)]"
              : "bg-[var(--webinar-secondary)]/10 text-[var(--webinar-secondary)]"
          }`}
        >
          {icon}
        </div>
      )}

      <div>
        <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--webinar-muted-text)]">
          {label}
        </span>

        <p className="mt-1.5 text-[15px] font-semibold leading-tight text-[var(--webinar-text)] sm:text-base">
          {value}
        </p>
      </div>
    </div>
  );
}
