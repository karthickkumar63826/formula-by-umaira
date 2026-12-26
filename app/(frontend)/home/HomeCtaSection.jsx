"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Sparkles } from "lucide-react";

export default function HomeCtaSection({ upcoming }) {
  if (!upcoming) return null;

  const formattedDate = new Date(upcoming.startAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const price = upcoming.price && Number(upcoming.price) > 0
    ? new Intl.NumberFormat("en-IN", { style: "currency", currency: upcoming.currency || "INR", maximumFractionDigits: 0 }).format(Number(upcoming.price))
    : null;

  return (
    <section className="bg-[#0f1417] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl border border-[#78DDE5]/20 bg-[#14262B] px-7 py-12 sm:px-12 sm:py-14"
        >
          <div className="relative z-10 flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
            {/* Content */}
            <div className="max-w-xl">
              <div className="mb-5 flex items-center justify-center gap-2 md:justify-start">
                <Sparkles size={14} className="text-[#78DDE5]" />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#78DDE5]">
                  Upcoming Workshop
                </p>
              </div>

              <h3 className="text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl">
                {upcoming.title}
              </h3>

              {upcoming.seoDescription && (
                <p className="mt-4 text-sm leading-7 text-white/55">
                  {upcoming.seoDescription}
                </p>
              )}

              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-white/60 md:justify-start">
                <CalendarDays size={15} className="text-[#78DDE5]" />
                {formattedDate}
                {upcoming.seatLimit && (
                  <>
                    <span className="mx-1 text-white/20">|</span>
                    {upcoming.seatLimit} Seats Only
                  </>
                )}
              </div>
            </div>

            {/* Price and CTA */}
            <div className="flex shrink-0 flex-col items-center gap-5">
              {price && (
                <div className="text-center">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                    Registration Fee
                  </p>
                  <p className="mt-1 text-4xl font-black tracking-tight text-white">
                    {price}
                  </p>
                </div>
              )}

              <Link
                href={`/webinars/${upcoming.slug}`}
                className="group inline-flex items-center gap-3 rounded-xl bg-[#299BA8] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#35adba]"
              >
                Register Now
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
