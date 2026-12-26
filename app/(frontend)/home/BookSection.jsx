"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, CheckCircle2, Sparkles } from "lucide-react";

const INCLUSIONS = [
  "600+ professional formulations",
  "Ingredient science & ratios",
  "Skincare, haircare & more",
  "Licence guidance & support",
  "Lifetime reference material",
];

export default function BookSection() {
  return (
    <section
      id="book"
      className="scroll-mt-24 border-y border-[#77d2df]/15 bg-[#101B20] px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Book Showcase */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative flex items-center justify-center px-6 py-10 sm:py-14"
        >
          {/* Book image */}
          <motion.div
            whileHover={{ y: -8, rotate: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative z-10 w-[210px] sm:w-[250px] lg:w-[350px]"
          >
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#17272C] shadow-[0_25px_65px_rgba(0,0,0,0.4),12px_12px_0px_rgba(8,100,115,0.3)]">
              <img
                src="/images/cosmetic-formulation-book.png"
                alt="Cosmetic Formulation Book by Formula by Umaira"
                className="block aspect-[3/4] w-full object-cover"
              />
            </div>

            {/* Bottom reflection */}
            <div className="absolute -bottom-5 left-[10%] h-5 w-[80%] rounded-full bg-[#299BA8]/20 blur-xl" />
          </motion.div>

          {/* Price badge */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 right-0 z-20 rounded-2xl border border-[#78DDE5]/20 bg-[#086473] px-4 py-3 shadow-xl sm:bottom-12 sm:right-2"
          >
            <p className="text-[9px] font-bold uppercase tracking-widest text-white/60">
              Special Price
            </p>
            <p className="text-xs font-semibold text-white/50 line-through">
              ₹80,000
            </p>
            <p className="text-xl font-black text-white">₹50,000</p>
          </motion.div>

          {/* Floating label */}
          <div className="absolute left-0 top-8 z-20 rounded-full border border-[#78DDE5]/15 bg-[#17272C] px-4 py-2 sm:left-2">
            <span className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-[#78DDE5]">
              <Sparkles size={13} />
              600+ Formulations
            </span>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#78DDE5]" />
            <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#78DDE5]">
              The Ultimate Reference
            </p>
          </div>

          <h2 className="max-w-xl text-3xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-4xl lg:text-[6xl]">
            Everything you need to master{" "}
            <span className="text-[#78DDE5]">cosmetic formulation.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-white/55 sm:text-base">
            Go beyond recipes. Understand ingredients, master formulation
            techniques, and explore a comprehensive collection of professional
            beauty product formulations in one complete reference book.
          </p>

          {/* Inclusions */}
          <div className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {INCLUSIONS.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0 text-[#78DDE5]"
                />
                <span className="text-sm leading-6 text-white/75">{item}</span>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#book"
              className="group inline-flex items-center gap-4 rounded-xl bg-[#299BA8] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#35adba] hover:shadow-[0_10px_30px_rgba(41,155,168,0.2)]"
            >
              Get Your Copy — ₹50,000
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={17} />
              </span>
            </a>

            <span className="text-xs text-white/40">
              Lifetime reference material
            </span>
          </div>

          <p className="mt-5 max-w-md text-[11px] leading-5 text-white/35">
            Includes licence guidance and ongoing support. Confirm current offer
            validity before purchase.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
