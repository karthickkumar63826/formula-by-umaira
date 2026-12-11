"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, FlaskConical, Sparkles } from "lucide-react";

const founderPhotos = [
  "umaira1.jpg",
  "umaira2.jpeg",
  "umaira3.PNG",
  "umaira4.jpeg",
  "umaira5.jpeg",
];

export default function FounderJourneySection() {
  return (
    <section className="relative isolate overflow-hidden border-y border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-5 py-16 text-[var(--webinar-text)] sm:px-8 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full border border-[var(--webinar-secondary)]/20 sm:h-80 sm:w-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-12 h-56 w-56 rounded-full border border-[var(--webinar-secondary)]/20 sm:h-80 sm:w-80"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--webinar-secondary)]">
            <FlaskConical className="h-4 w-4" />
            The woman behind the formula
          </p>
          <h2 className="mt-5 text-3xl font-black leading-tight text-[var(--webinar-text)] sm:text-3xl lg:text-4xl">
            From Homemaker to Entrepreneur
          </h2>
          <div className="mt-7 flex items-center gap-3 text-sm font-bold text-[var(--webinar-secondary)]">
            <Sparkles className="h-4 w-4" />
            Umaira Habib
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="space-y-5 lg:col-span-7"
        >
          <p className="text-base leading-8 text-[var(--webinar-text)] sm:text-lg">
            Meet Umaira Habib — a woman who turned her passion for cosmetic
            formulation into a beauty brand. What started as a personal interest
            grew into Honey N Beaute, a brand that has reached over 400,000
            customers.
          </p>
          <p className="text-sm leading-7 text-[var(--webinar-muted-text)] sm:text-base">
            With nearly 10 years of industry experience and 9 years of building
            Honey N Beaute, she is now sharing her knowledge through Formula By
            Umaira.
          </p>
          <p className="text-sm leading-7 text-[var(--webinar-muted-text)] sm:text-base">
            Her goal is simple — to make cosmetic science easier to understand
            and help others create something of their own.
          </p>
          <div className="flex items-start gap-3 border-l-2 border-[var(--webinar-secondary)] pl-4 pt-1">
            <p className="text-lg font-extrabold leading-snug text-[var(--webinar-primary)] sm:text-xl">
              She started with a dream. Your journey can start here, too.
            </p>
            <ArrowDownRight className="mt-1 h-5 w-5 shrink-0 text-[var(--webinar-secondary)]" />
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {founderPhotos.map((photo, index) => (
          <motion.figure
            key={photo}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className={`overflow-hidden rounded-2xl border border-[var(--webinar-border)] bg-[var(--webinar-background)] shadow-sm ${index === 0 ? "col-span-2 sm:col-span-1" : ""}`}
          >
            <img
              src={`/siteimages/umaira/${photo}`}
              alt={`Umaira founder journey photo ${index + 1}`}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
