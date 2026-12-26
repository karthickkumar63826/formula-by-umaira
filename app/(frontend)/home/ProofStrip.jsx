"use client";

import { motion } from "framer-motion";

const STATS = [
  { figure: "800+", label: "Students trained" },
  { figure: "600+", label: "Formulations taught" },
  { figure: "6+", label: "Entrepreneurial awards" },
  { figure: "700K", label: "Combined social followers" },
];

export default function ProofStrip() {
  return (
    <section className="border-y border-[#77d2df]/20 bg-[#0f1417] px-5 py-10 sm:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
        {STATS.map(({ figure, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="bg-[#0f1417] px-6 py-7 text-center"
          >
            <p className="text-3xl font-semibold  text-white sm:text-4xl">
              {figure}
            </p>
            <p className="mx-auto mt-2 max-w-[12rem] text-[11px] font-semibold leading-relaxed text-white/70 sm:text-xs">
              {label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
