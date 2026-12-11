"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, FlaskConical } from "lucide-react";
import RegistrationModal from "../../../../../../components/RegistrationModal";

const DEFAULT = {
  eyebrow: "Why stop at using skincare?",
  headline: "You've Been Using Skincare. Now Learn to Make It.",
  lead: "You know how to apply a serum. But do you know how it's made?",
  questions: [
    "What ingredients go into it?",
    "How much of each ingredient should you add?",
    "What should you mix first?",
    "How do these ingredients come together to create a serum?",
  ],
  explanation: "That's exactly what we're going to teach you.",
  reassurance:
    "You don't need a chemistry degree or previous formulation experience. We'll guide you through the process in a simple, practical way.",
  closing: "This time, you're not just the skincare user. You're the creator.",
  ctaText: "I WANT TO LEARN",
};

export default function WhyAnimatedContent({
  webinar,
  themeVariables,
}) {
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const content = DEFAULT;
  const questions = content.questions;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-6xl"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--webinar-secondary)]/50 bg-[var(--webinar-surface)] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[var(--webinar-primary)] sm:text-xs">
              <FlaskConical className="h-4 w-4 text-[var(--webinar-secondary)]" />
              {content.eyebrow}
            </p>
            <h2 className="mt-6 text-3xl font-black leading-tight text-[var(--webinar-text)] sm:text-3xl lg:text-4xl">
              {content.headline}
            </h2>
            <p className="mt-5 text-lg font-semibold leading-8 text-[var(--webinar-muted-text)]">
              {content.lead}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-2">
              {questions.map((question, index) => (
                <motion.article
                  key={`${question}-${index}`}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="flex min-h-24 items-start gap-3 rounded-2xl border-2 border-[var(--webinar-primary)] bg-[var(--webinar-secondary)] p-4 shadow-[6px_7px_0px_var(--webinar-primary)]"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--webinar-primary)] text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <p className="text-sm font-bold leading-6 text-[var(--webinar-primary)]">
                    {question}
                  </p>
                </motion.article>
              ))}
            </div>

            <p className="mt-6 text-base font-extrabold leading-7 text-[var(--webinar-primary)] sm:text-lg">
              {content.explanation}
            </p>
            <p className="mt-2 text-sm leading-7 text-[var(--webinar-muted-text)] sm:text-base">
              {content.reassurance}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-[var(--webinar-secondary)]/45 bg-[var(--webinar-primary)] p-4 text-white sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-6 sm:py-4">
          <p className="max-w-2xl text-base font-extrabold leading-snug sm:text-lg">
            {content.closing}
          </p>
          <button
            type="button"
            onClick={() => setRegistrationOpen(true)}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--webinar-secondary)] px-4 py-3 text-xs font-black uppercase tracking-wide text-[var(--webinar-primary)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:px-5"
          >
            <p className="font-black"> {content.ctaText}</p>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>

      {registrationOpen && (
        <RegistrationModal
          slug={webinar.slug}
          onClose={() => setRegistrationOpen(false)}
          themeVariables={themeVariables}
          price={webinar.price}
          currency={webinar.currency}
          startAt={webinar.startAt}
        />
      )}
    </>
  );
}
