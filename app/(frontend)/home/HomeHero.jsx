"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";

const easing = [0.22, 1, 0.36, 1];

export default function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden px-5 py-16 sm:px-8 sm:py-24 lg:py-30">
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: "radial-gradient(#000000 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easing }}
        >
          <p className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.25em] ">
            <span className="h-px w-6 bg-black" />
            The Art &amp; Science of Cosmetic Formulation
          </p>
          <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-[-0.04em]   sm:text-5xl lg:text-6xl ">
            Make cosmetics.{" "}
            <span className="text-[#77d2df]">Build your own brand.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-6 smleading-8  sm:text-lg">
            Learn how skincare and haircare products are made — with Umaira
            Habib, Certified Cosmetic Chemist and founder of Honey N Beaute.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/webinars"
              className="group inline-flex items-center gap-3 rounded-2xl bg-[#77D2DF] px-6 py-3.5 text-sm font-black   shadow-[4px_4px_0px_#000] transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Explore Workshops
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 transition group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </span>
            </Link>
            <a
              href="#founder"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-6 py-3.5 text-sm font-bold  /80 transition hover:border-[#77d2df]/50 hover: "
            >
              <MessageCircle size={15} />
              Meet Umaira
            </a>
          </div>
        </motion.div>

        {/* Founder portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: easing }}
          className="relative mx-auto w-full max-w-xs lg:max-w-sm"
        >
          <div className="relative overflow-hidden rounded-3xl border-2 border-[#77D2DF]/30 bg-[#77D2DF] shadow-[8px_10px_0px_#000]">
            <img
              src="/siteimages/website/umaira.webp"
              alt="Umaira Habib — Founder, Formula by Umaira"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4   backdrop-blur-sm">
              <p className="text-xl font-black text-white  ">Umaira Habib</p>
              <p className="mt-0.5 text-[11px] text-white">
                Certified Cosmetic Chemist · Founder, Honey N Beaute
              </p>
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 top-8 rounded-2xl border border-[#77d2df]/40 bg-[#77D2DF] px-4 py-3 shadow-lg"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest  /70">
              Since
            </p>
            <p className="text-xl font-black  ">2018</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
