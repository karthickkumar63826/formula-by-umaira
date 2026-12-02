"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, PackageCheck, Sparkles } from "lucide-react";
import RegistrationModal from "../../../../../components/RegistrationModal";

const inclusions = [
  "No searching for ingredients.",
  "No guessing what to buy.",
  "No additional kit or shipping charges.",
];

export default function FreeKitSection({ webinar, themeVariables }) {
  const [registrationOpen, setRegistrationOpen] = useState(false);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[var(--webinar-primary)] px-5 py-16 text-white sm:px-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[var(--webinar-secondary)]/60" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="relative mx-auto max-w-5xl text-center"
        >
          <h2 className="mx-auto mt-6 max-w-4xl text-3xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
            Your Ingredients Are on Us!
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-white/75 sm:text-lg">
            Don&apos;t know where to buy cosmetic raw materials? We&apos;ve
            already taken care of that. Register for the masterclass and receive
            a{" "}
            <strong className="font-extrabold text-[var(--webinar-secondary)]">
              FREE kit
            </strong>{" "}
            containing the raw materials required to make your Fast Whitening
            Serum.
          </p>

          <div className="mx-auto mt-8 grid max-w-4xl gap-3 text-left sm:grid-cols-3">
            {inclusions.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/5 p-4"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--webinar-secondary)] text-[var(--webinar-primary)]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm font-semibold leading-6 text-white/90">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-2xl font-black sm:text-3xl">
            <span>We Send It.</span>
            <Sparkles className="h-5 w-5 text-[var(--webinar-secondary)]" />
            <span>We Teach It.</span>
            <Sparkles className="h-5 w-5 text-[var(--webinar-secondary)]" />
            <span className="text-[var(--webinar-secondary)]">
              You Make It.
            </span>
          </p>
          <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base">
            Your raw materials kit and delivery are included in your ₹999
            registration.
          </p>

          <button
            type="button"
            onClick={() => setRegistrationOpen(true)}
            className="mt-8 inline-flex min-h-14 font items-center justify-center gap-3 rounded-xl bg-[var(--webinar-secondary)] px-7 py-4 text-sm  uppercase tracking-wide text-[var(--webinar-primary)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="font-extrabold">Claim my free kit</p>
            <PackageCheck className="h-4 w-4" />
          </button>
        </motion.div>
      </section>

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
