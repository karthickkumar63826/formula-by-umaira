"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Beaker,
  ClipboardCheck,
  PackageCheck,
  Video,
} from "lucide-react";
import RegistrationModal from "@/components/RegistrationModal";

const STEPS = [
  {
    title: "Register",
    description: "Book your masterclass seat for ₹999.",
    icon: ClipboardCheck,
  },
  {
    title: "Receive Your FREE Kit",
    description:
      "Get the required formulation raw materials delivered to your doorstep.",
    icon: PackageCheck,
  },
  {
    title: "Join the Live Masterclass",
    description: "Learn directly from Umaira in Tamil and English.",
    icon: Video,
  },
  {
    title: "Make Your Own Serum",
    description: "Follow the process and create your first serum step by step.",
    icon: Beaker,
  },
  {
    title: "Receive Your Certificate",
    description:
      "Complete the masterclass and celebrate your first formulation milestone.",
    icon: Award,
  },
];

export default function HowItWorksSection({ webinar, themeVariables }) {
  const [registrationOpen, setRegistrationOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--webinar-primary)] px-5 py-16 text-white sm:px-8 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[var(--webinar-secondary)]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-[var(--webinar-secondary)]/15"
        />

        <div className="relative mx-auto max-w-6xl">
          <motion.header
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="mt-5 text-2xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
              Five Simple Steps to Your First Serum.
            </h2>
          </motion.header>

          <div className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5">
            <div
              aria-hidden="true"
              className="absolute left-[10%] right-[10%] top-10 hidden h-px bg-[var(--webinar-secondary)]/30 lg:block"
            />
            {STEPS.map(({ title, description, icon: Icon }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="relative rounded-2xl border border-white/12 bg-white/[0.055] p-5 sm:p-6"
              >
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--webinar-secondary)]/40 bg-[var(--webinar-primary)] text-[var(--webinar-secondary)] shadow-[0_0_0_6px_var(--webinar-primary)]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-6 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--webinar-secondary)]">
                  Step {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-lg font-extrabold leading-snug text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  {description}
                </p>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="mt-9 flex justify-center"
          >
            <button
              type="button"
              onClick={() => setRegistrationOpen(true)}
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[var(--webinar-secondary)] px-7 py-4 text-sm font-extrabold uppercase tracking-wide text-[var(--webinar-primary)] shadow-[0_8px_24px_rgba(111,224,235,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(111,224,235,0.28)]"
            >
              <p className="font-black">I&apos;m Ready to Get Started</p>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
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
