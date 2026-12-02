"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  BookOpenCheck,
  FlaskConical,
  Languages,
  PackageCheck,
  ScanSearch,
} from "lucide-react";

const differences = [
  {
    icon: FlaskConical,
    title: "Learn by Doing",
    description:
      "Experience a real formulation from raw materials to the finished serum.",
  },
  {
    icon: PackageCheck,
    title: "No Ingredient Hunting",
    description: "Receive the required raw materials at your doorstep.",
  },
  {
    icon: Languages,
    title: "Simple Explanations",
    description:
      "Learn in Tamil and English without complicated scientific terms.",
  },
  {
    icon: BadgeCheck,
    title: "Learn From Real Experience",
    description:
      "Get guidance from a cosmetic chemist who develops her own products.",
  },
  {
    icon: BookOpenCheck,
    title: "Understand the Why, Not Just the How",
    description:
      "Learn the purpose of ingredients, measurements and mixing methods.",
  },
  {
    icon: ScanSearch,
    title: "One Clear Price",
    description:
      "Your live class, raw materials kit, shipping and certificate are included in ₹999.",
  },
];

export default function WhatMakesUsDifferentSection() {
  return (
    <section className="relative overflow-hidden border-y border-[var(--webinar-border)] bg-[var(--webinar-primary)] px-5 py-16 text-white sm:px-8 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[var(--webinar-secondary)]/20 sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -right-8 -top-12 h-48 w-48 rounded-full border border-[var(--webinar-secondary)]/15 sm:h-72 sm:w-72" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="mt-5 text-3xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
            Don&apos;t Just Watch. Make It With Us.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/65 sm:text-base">
            A practical, guided experience designed to take you from curious
            learner to confident creator.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-6">
          {differences.map(({ icon: Icon, title, description }, index) => {
            return (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.05 }}
                whileHover={{ y: -3 }}
                className={`group relative overflow-hidden rounded-2xl border p-5 transition-colors sm:p-6  border-white/10 bg-white/[0.055] text-white hover:border-[var(--webinar-secondary)] hover:bg-white/[0.09] lg:col-span-2 shadow-[3px_4px_0px_var(--webinar-secondary)]`}
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--webinar-secondary)]/10 text-[var(--webinar-secondary)]`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span
                  className={`absolute right-5 top-5 text-[10px] font-black tracking-[0.18em] text-white/25`}
                >
                  0{index + 1}
                </span>
                <div className={"mt-5"}>
                  <h3
                    className={`text-lg font-extrabold leading-snug text-white`}
                  >
                    {title}
                  </h3>
                  <p className={`mt-2 text-sm leading-6 text-white/60`}>
                    {description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-8 border-t border-white/15 px-4 pt-7 text-center text-base font-extrabold leading-relaxed text-white sm:mt-10 sm:px-8 sm:pt-9 sm:text-lg"
        >
          Practical Learning. Real Knowledge. A Skill You Can Build On.
        </motion.p>
      </div>
    </section>
  );
}
