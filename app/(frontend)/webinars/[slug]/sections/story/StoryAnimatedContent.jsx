"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, CheckCircle2 } from "lucide-react";

const easing = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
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

export default function StoryAnimatedContent({
  headline,
  paragraphs = [],
  image,
  welcomeVideoUrl,
  captionsUrl,
  certificateAlt = "ISO Certificate",
}) {
  const validParagraphs = paragraphs.filter(Boolean);
  const certificateImage = image?.imageUrl;

  if (!headline && !validParagraphs.length && !certificateImage && !welcomeVideoUrl) {
    return null;
  }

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
      {/* =====================================================
          SECTION LABEL
      ====================================================== */}

      <motion.div variants={fadeUp} className="mb-8 flex items-center gap-3">
        <span
          className="h-px w-8"
          style={{
            background: "var(--webinar-secondary)",
          }}
        />

        <span
          className="text-[9px] font-bold uppercase tracking-[0.3em]"
          style={{
            color: "var(--webinar-secondary)",
          }}
        >
          Our Story
        </span>
      </motion.div>

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <div className="grid items-start gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
        {/* =================================================
            STORY CONTENT
        ================================================== */}

        <motion.div variants={stagger}>
          {headline && (
            <motion.h2
              variants={fadeUp}
              className="w-full max-w-3xl text-2xl font-semibold leading-[1.18] tracking-[-0.04em] text-[var(--webinar-text)] sm:text-3xl lg:text-4xl "
            >
              {headline}
            </motion.h2>
          )}

          {validParagraphs.length > 0 && (
            <motion.div variants={stagger} className="mt-7 max-w-2xl">
              {validParagraphs.map((paragraph, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  className="group relative border-b py-5 last:border-b-0"
                  style={{
                    borderColor: "var(--webinar-border)",
                  }}
                >
                  <div className="flex gap-4 sm:gap-6">
                    <span
                      className="pt-1 text-[9px] font-bold tracking-[0.2em]"
                      style={{
                        color: "var(--webinar-secondary)",
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p
                      className={`flex-1 leading-[1.8] ${
                        index === 0
                          ? "text-[15px] font-medium sm:text-base"
                          : "text-[14px] sm:text-[15px]"
                      }`}
                      style={{
                        color:
                          index === 0
                            ? "var(--webinar-text)"
                            : "var(--webinar-muted-text)",
                      }}
                    >
                      {paragraph}
                    </p>
                  </div>

                  <span
                    className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-14"
                    style={{
                      background: "var(--webinar-secondary)",
                    }}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.div>

        {welcomeVideoUrl && (
          <motion.div variants={fadeUp} className="overflow-hidden rounded-2xl border border-[var(--webinar-border)] bg-[var(--webinar-primary)] p-3 shadow-lg sm:p-4">
            <video controls preload="metadata" className="aspect-video w-full rounded-xl bg-black" aria-label="Welcome from your mentor">
              <source src={welcomeVideoUrl} />
              {captionsUrl && <track kind="captions" src={captionsUrl} srcLang="en" label="English captions" default />}
              Your browser does not support video playback.
            </video>
            <p className="px-1 pt-3 text-xs font-semibold text-white">Meet Umaira · Your mentor for this masterclass</p>
          </motion.div>
        )}

        {/* =================================================
            ISO CERTIFICATE
        ================================================== */}

        {certificateImage && (
          <motion.div
            variants={fadeUp}
            className="relative mx-auto w-full max-w-[360px] lg:mx-0 lg:ml-auto"
          >
            {/* Offset border */}
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 h-full w-full rounded-xl border"
              style={{
                borderColor:
                  "color-mix(in srgb, var(--webinar-secondary) 25%, var(--webinar-border))",
              }}
            />

            {/* Certificate */}
            <div
              className="relative overflow-hidden rounded-xl border p-3 sm:p-4"
              style={{
                background: "var(--webinar-surface)",
                borderColor: "var(--webinar-border)",
                boxShadow: "0 20px 50px -30px rgba(0,0,0,0.25)",
              }}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                <Image
                  src={certificateImage}
                  alt={certificateAlt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 360px"
                  className="object-contain transition-transform duration-700 hover:scale-[1.015]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
