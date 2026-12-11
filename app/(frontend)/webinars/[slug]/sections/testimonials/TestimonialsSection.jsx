"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";

export default function TestimonialsSection({ data = {} }) {
  const reduceMotion = useReducedMotion();

  const items = (data.items || []).filter((item) => item?.quote && item?.name);

  if (!items.length) return null;

  return (
    <section className="border-y border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[var(--webinar-secondary)]">
            From previous learners
          </p>

          <h2 className="mt-3 text-2xl font-semibold leading-tight text-[var(--webinar-text)] sm:text-3xl">
            {data.headline || "Student experiences"}
          </h2>

          {data.intro && (
            <p className="mt-3 max-w-xl text-xs leading-6 text-[var(--webinar-muted-text)] sm:text-sm">
              {data.intro}
            </p>
          )}
        </div>

        {/* Testimonial Grid */}
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <motion.article
              key={`${item.name}-${index}`}
              initial={reduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: reduceMotion ? 0 : index * 0.07,
              }}
              className="group overflow-hidden rounded-xl border border-[var(--webinar-border)] bg-[var(--webinar-background)] transition-colors duration-300 hover:border-[var(--webinar-secondary)]/50"
            >
              {/* Image / Video */}
              {(item.imageUrl || item.videoUrl) && (
                <div className="relative overflow-hidden bg-[var(--webinar-image-background)]">
                  {item.videoUrl ? (
                    <video
                      controls
                      preload="metadata"
                      poster={item.imageUrl || undefined}
                      className="aspect-[16/9] w-full object-cover"
                    >
                      <source src={item.videoUrl} />
                      <p>Your browser does not support video playback.</p>
                    </video>
                  ) : (
                    <img
                      src={item.imageUrl}
                      alt={`Testimonial from ${item.name}`}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                </div>
              )}

              {/* Content */}
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <Quote
                    aria-hidden="true"
                    className="h-5 w-5 text-[var(--webinar-secondary)]"
                    strokeWidth={1.7}
                  />

                  <span className="text-[10px] font-medium tracking-widest text-[var(--webinar-muted-text)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <blockquote className="mt-4 text-sm leading-7 text-[var(--webinar-text)]">
                  “{item.quote}”
                </blockquote>

                <div className="mt-5 border-t border-[var(--webinar-border)] pt-4">
                  <p className="text-xs font-bold text-[var(--webinar-text)]">
                    {item.name}
                  </p>

                  {item.className && (
                    <p className="mt-1 text-[11px] text-[var(--webinar-muted-text)]">
                      {item.className}
                    </p>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
