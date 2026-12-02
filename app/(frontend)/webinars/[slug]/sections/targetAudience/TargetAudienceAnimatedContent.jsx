"use client";

import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  FlaskConical,
  Sparkles,
  Users,
} from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

const easing = [0.22, 1, 0.36, 1];
const AUDIENCE_IMAGES = [
  "/siteimages/who/skincare.webp",
  "/siteimages/who/gettyimages-1449552590-612x612.jpg",
  "/siteimages/who/students.webp",
  "/siteimages/who/working.webp",
  "/siteimages/who/entruperner.webp",
  "/siteimages/who/formulators.webp",
];

export default function TargetAudienceAnimatedContent({
  headline,
  items = [],
  paragraphs = [],
}) {
  const validItems = items.filter(
    (item) => typeof item === "string" || item?.title || item?.description,
  );
  const validParagraphs = paragraphs.filter(Boolean);
  const carouselControls = useAnimationControls();
  const prefersReducedMotion = useReducedMotion();
  const carouselCopies =
    prefersReducedMotion || validItems.length < 2 ? [0] : [0, 1];

  useEffect(() => {
    if (prefersReducedMotion || validItems.length < 2) return;

    carouselControls.start({
      x: "-50%",
      transition: {
        duration: Math.max(30, validItems.length * 6),
        ease: "linear",
        repeat: Infinity,
      },
    });

    return () => carouselControls.stop();
  }, [carouselControls, prefersReducedMotion, validItems.length]);

  function resumeCarousel() {
    if (prefersReducedMotion || validItems.length < 2) return;
    carouselControls.start({
      x: "-50%",
      transition: {
        duration: Math.max(30, validItems.length * 6),
        ease: "linear",
        repeat: Infinity,
      },
    });
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
      className="relative"
    >
      <motion.header
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.55, ease: easing },
          },
        }}
        className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end mx-auto max-w-6xl"
      >
        <div className="">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--webinar-secondary)]/60 bg-[var(--webinar-surface)] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--webinar-primary)] sm:text-xs">
            <Users className="h-4 w-4 text-[var(--webinar-primary)]" />
            Who it&apos;s for
          </span>
          {headline && (
            <h2 className="mt-5 max-w-3xl text-2xl font-black leading-tight tracking-[-0.035em] text-[var(--webinar-text)] sm:text-3xl lg:text-4xl">
              {headline}
            </h2>
          )}
        </div>

        <div className="flex items-center gap-3 border-l-2 border-[var(--webinar-secondary)] pl-4 text-sm font-semibold leading-6 text-[var(--webinar-muted-text)] lg:max-w-52">
          <FlaskConical className="h-5 w-5 shrink-0 text-[var(--webinar-primary)]" />
          A welcoming start, whatever your background.
        </div>
      </motion.header>

      {validItems.length > 0 && (
        <div
          className={`relative mt-9 py-2 lg:mt-12 ${prefersReducedMotion || validItems.length < 2 ? "overflow-x-auto" : "overflow-hidden"}`}
          onPointerEnter={() => carouselControls.stop()}
          onPointerLeave={resumeCarousel}
          onFocusCapture={() => carouselControls.stop()}
          onBlurCapture={resumeCarousel}
          role="region"
          aria-roledescription="carousel"
          tabIndex={0}
          aria-label="Audience examples carousel. Hover or focus to pause."
        >
          <motion.div
            className="flex w-max gap-0"
            animate={carouselControls}
            initial={{ x: 0 }}
          >
            {carouselCopies.map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 gap-4 pr-4"
                aria-hidden={copy === 1}
              >
                {validItems.map((item, index) => {
                  const title = typeof item === "string" ? item : item.title;
                  const description =
                    typeof item === "string" ? "" : item.description;

                  return (
                    <motion.article
                      key={`${title}-${index}`}
                      variants={{
                        hidden: { opacity: 0, y: 22 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.5, ease: easing },
                        },
                      }}
                      whileHover={{ y: -6 }}
                      className="group relative flex min-h-[27rem] w-[min(82vw,21rem)] shrink-0 flex-col overflow-hidden rounded-[1.5rem] border border-[var(--webinar-border)] bg-[var(--webinar-surface)] transition-all duration-300 hover:border-[var(--webinar-secondary)]/60 hover:shadow-[0_18px_40px_rgba(15,20,23,0.10)] sm:w-[22rem]"
                    >
                      {/* Image section */}
                      <div className="relative h-52 shrink-0 overflow-hidden">
                        {AUDIENCE_IMAGES[index] ? (
                          <Image
                            src={AUDIENCE_IMAGES[index]}
                            alt={title}
                            fill
                            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        ) : (
                          <div className="h-full w-full bg-[var(--webinar-secondary)]/10" />
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

                        <span className="absolute bottom-4 left-5 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                          Who this is for
                        </span>

                        <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/20 text-xs font-bold text-white backdrop-blur-md">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Content section */}
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="mb-4 h-1 w-10 rounded-full bg-[var(--webinar-secondary)] transition-all duration-300 group-hover:w-16" />

                        <h3 className="text-xl font-extrabold leading-snug tracking-tight text-[var(--webinar-text)]">
                          {title}
                        </h3>

                        {description && (
                          <p className="mt-3 text-sm leading-7 text-[var(--webinar-muted-text)]">
                            {description}
                          </p>
                        )}

                        <div className="mt-auto flex items-center justify-between border-t border-[var(--webinar-border)] pt-5">
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--webinar-muted-text)]">
                            Perfect for you
                          </span>

                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--webinar-secondary)]/15 text-[var(--webinar-primary)] transition-all duration-300 group-hover:bg-[var(--webinar-secondary)] group-hover:translate-x-1">
                            <ArrowUpRight size={16} />
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </div>
      )}

      {validParagraphs.length > 0 && (
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, ease: easing },
            },
          }}
          className="mt-7 mx-auto max-w-6xl flex gap-4 rounded-2xl border border-[var(--webinar-secondary)]/50 bg-[var(--webinar-surface)] px-5 py-5 sm:px-7"
        >
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--webinar-primary)] text-[var(--webinar-secondary)]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="space-y-2">
            {validParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-6 text-[var(--webinar-muted-text)] sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
