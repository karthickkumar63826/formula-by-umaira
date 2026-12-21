"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const COLORS = {
  background: "#FFFFFF",
  heading: "#101B20",
  text: "#40565D",
  border: "#77D2DF",
  button: "#086473",
};

export default function HomeLanding() {
  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: COLORS.background }}
    >
      <section className="flex min-h-[calc(100vh-80px)] items-center justify-center px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto w-full max-w-5xl text-center"
        >
          <p
            className="text-xs font-medium uppercase tracking-[0.35em] sm:text-sm"
            style={{ color: COLORS.text }}
          >
            The Art & Science of Cosmetic Formulation
          </p>

          <h1
            className="mt-10 text-6xl font-bold leading-[1.08] tracking-tight sm:text-7xl md:text-8xl lg:text-[112px]"
            style={{ color: COLORS.heading }}
          >
            Formula
            <span className="block font-semibold text-[#086473]">By Umaira.</span>
          </h1>

          <p
            className="mx-auto mt-9 max-w-xl text-base leading-8 sm:text-lg"
            style={{ color: COLORS.text }}
          >
            Understand ingredients. Discover formulation. Create with
            confidence.
          </p>

          <div className="mt-12 flex justify-center">
            <Link
              href="/webinars"
              className="group inline-flex items-center gap-4 rounded-xl border-2 px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#101B20]"
              style={{
                borderColor: COLORS.button,
                backgroundColor: COLORS.button,
              }}
            >
              Explore Courses
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          <div
            className="mx-auto mt-20 h-px w-20"
            style={{ backgroundColor: COLORS.border }}
          />

          <p
            className="mt-6 text-[10px] uppercase tracking-[0.3em]"
            style={{ color: COLORS.text }}
          >
            Learn · Formulate · Innovate
          </p>
        </motion.div>
      </section>
    </main>
  );
}
