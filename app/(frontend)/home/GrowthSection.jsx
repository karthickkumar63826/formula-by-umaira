"use client";

import { motion } from "framer-motion";

const METRICS = [
  { figure: "10 Lakh+", label: "Brand reach (Honey N Beaute)" },
  { figure: "2 Lakh+", label: "Reviews & before-afters" },
  { figure: "20M", label: "Monthly social views" },
];

export default function GrowthSection() {
  return (
    <section className="bg-[#101b20] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-xl"
        >
          <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#77d2df]">Growth &amp; Recognitions</p>
          <h2 className="mt-3 text-3xl font-black leading-tight tracking-[-0.04em] text-white sm:text-4xl">A brand built on real results.</h2>
          <p className="mt-4 text-sm leading-7 text-white/55">Figures reflect Honey N Beaute brand performance. Confirm measurement periods before public release.</p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-3">
          {METRICS.map(({ figure, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-2xl border border-[#77d2df]/20 bg-[#1b2a2e] p-7"
            >
              <p className="text-4xl font-black text-[#77d2df]">{figure}</p>
              <p className="mt-3 text-sm leading-6 text-white/65">{label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="flex aspect-square items-center justify-center rounded-2xl border border-[#77d2df]/15 bg-[#1b2a2e] text-[10px] font-bold uppercase tracking-widest text-[#77d2df]/35">
              [ Award / Media photo {n} ]
            </div>
          ))}
        </motion.div>
        <p className="mt-4 text-[10px] text-white/40">
          Published brand figures from{" "}
          <a href="https://honeynbeaute.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white/60">
            Honey N Beaute founder page
          </a>
          . Distinguish customer outcomes from student outcomes.
        </p>
      </div>
    </section>
  );
}
