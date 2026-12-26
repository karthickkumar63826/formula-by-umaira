"use client";

import { motion } from "framer-motion";
import { FlaskConical, Sparkles, ArrowUpRight } from "lucide-react";

const PHOTOS = ["umaira2.jpeg", "umaira3.PNG", "umaira4.jpeg", "umaira5.jpeg"];

export default function HomeFounderSection() {
  return (
    <section id="founder" className="scroll-mt-24 relative isolate overflow-hidden border-y border-[#77d2df]/20 bg-[#f8fefe] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-14 h-72 w-72 rounded-full border border-[#77d2df]/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-12 h-72 w-72 rounded-full border border-[#77d2df]/15" />

      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#086473]">
            <FlaskConical className="h-4 w-4" />The woman behind the formula
          </p>
          <h2 className="mt-5 text-3xl font-black leading-tight tracking-[-0.04em] text-[#101b20] sm:text-4xl">
            From making soaps at home to building a skincare brand.
          </h2>
          <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#086473]">
            <Sparkles className="h-4 w-4" />Umaira Habib
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="space-y-5 lg:col-span-7"
        >
          <p className="text-base leading-8 text-[#101b20] sm:text-lg">
            Umaira Habib started her cosmetic formulation journey in 2018 with a curiosity about what goes into the products we use every day. Armed with a B.Sc. in Chemistry, she built Honey N Beaute from the ground up.
          </p>
          <p className="text-sm leading-7 text-[#40565d] sm:text-base">
            Today, as a Certified Cosmetic Chemist (TN/003) with eight years of hands-on experience, she has reached over 10 lakh people through her brand and earned 6+ entrepreneurial awards.
          </p>
          <p className="text-sm leading-7 text-[#40565d] sm:text-base">
            Through Formula by Umaira, she shares that knowledge — making cosmetic science practical, approachable, and accessible to anyone who wants to create.
          </p>
          <div className="flex items-start gap-3 border-l-2 border-[#77d2df] pl-4 pt-1">
            <p className="text-base font-extrabold leading-snug text-[#086473] sm:text-lg">
              She started with a dream. Your journey can start here, too.
            </p>
          </div>
          <a href="#founder" className="group inline-flex items-center gap-2 text-sm font-bold text-[#086473] underline-offset-4 hover:underline">
            Read the full founder story
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {PHOTOS.map((photo, i) => (
          <motion.figure
            key={photo}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="overflow-hidden rounded-2xl border border-[#77d2df]/30 bg-[#e7f9f9] shadow-sm"
          >
            <img
              src={`/siteimages/umaira/${photo}`}
              alt={`Umaira founder photo ${i + 1}`}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
