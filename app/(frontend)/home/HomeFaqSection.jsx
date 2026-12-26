"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";

const FAQS = [
  {
    q: "Who are these workshops for?",
    a: "Anyone curious about cosmetic formulation — beginners, beauty enthusiasts, aspiring entrepreneurs, and working professionals. No prior experience is required.",
  },
  {
    q: "What do I get in a workshop?",
    a: "A live masterclass with Umaira, a free formulation kit (shipped to you), a certificate of completion, and access to the recorded session.",
  },
  {
    q: "What is the Lip Balm workshop on 6 Jan 2027?",
    a: "A live hands-on masterclass where you formulate a professional-grade lip balm from scratch. Ingredients, ratios, and technique — all covered. Join for just ₹99.",
  },
  {
    q: "Can I start a business after the workshop?",
    a: "The workshops teach you the science and skill of formulation. Whether you use that to build a brand is entirely your journey — we give you the knowledge to make informed decisions.",
  },
  {
    q: "What is the Formulation Book?",
    a: "A comprehensive reference covering 600+ professional formulations across skincare and haircare, with ingredient science, ratios, licence guidance, and ongoing support.",
  },
  {
    q: "How do I contact the team?",
    a: "Reach us through the enquiry form on any workshop page or via our social channels. Our team will get back to you shortly.",
  },
];

const easing = [0.22, 1, 0.36, 1];

export default function HomeFaqSection() {
  const [active, setActive] = useState(0);
  return (
    <section
      id="faq"
      className="scroll-mt-24 relative isolate overflow-hidden border-y border-[#77d2df]/20 bg-white px-5 py-16 sm:px-8 sm:py-20"
    >
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-[#77d2df]/30 pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-px w-7 bg-[#77d2df]" />
              <span className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-[#086473]">
                Frequently asked
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-tight tracking-[-0.04em] text-[#101b20] sm:text-3xl lg:text-4xl">
              Got questions? We have answers.
            </h2>
          </div>
          <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#77d2df]/30 bg-[#f8fefe] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#40565d]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#77d2df]" />
            {String(FAQS.length).padStart(2, "0")} answers
          </span>
        </div>

        <div className="grid gap-3">
          {FAQS.map(({ q, a }, i) => {
            const isOpen = active === i;
            return (
              <article
                key={i}
                className={`overflow-hidden rounded-2xl border transition-colors ${isOpen ? "border-[#77d2df] bg-[#f8fefe] shadow-sm" : "border-[#101b20]/10 bg-white"}`}
              >
                <button
                  type="button"
                  onClick={() => setActive(isOpen ? null : i)}
                  className="flex w-full items-center gap-3 px-4 py-4 text-left sm:gap-5 sm:px-6 sm:py-5"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[10px] font-extrabold tracking-[0.08em] ${isOpen ? "bg-[#086473] text-[#77d2df]" : "bg-[#e7f9f9] text-[#40565d]"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-[14px] font-medium leading-[1.45] text-[#101b20] sm:text-[15px]">
                    {q}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${isOpen ? "border-[#086473] bg-[#086473] text-[#77d2df]" : "border-[#101b20]/15 text-[#40565d]"}`}
                  >
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2, ease: easing }}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </motion.span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: easing }}
                      className="overflow-hidden"
                    >
                      <div className="ml-[4.25rem] mr-4 border-t border-[#77d2df]/20 pb-5 pt-4 sm:ml-[5.5rem] sm:mr-6 sm:pb-6">
                        <p className="max-w-3xl text-sm leading-7 text-[#40565d] sm:text-[15px]">
                          {a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
