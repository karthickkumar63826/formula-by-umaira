"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  FlaskConical,
  Microscope,
  Atom,
  Dna,
  TestTube,
  Orbit,
  Beaker,
  Pipette,
  ScanSearch,
  CircleDot,
  MoveUpRight,
} from "lucide-react";

const floatingIcons = [
  { Icon: Atom, position: "top-[12%] left-[18%]", delay: 0 },
  { Icon: FlaskConical, position: "top-[20%] right-[16%]", delay: 0.5 },
  { Icon: Microscope, position: "top-[48%] left-[8%]", delay: 1 },
  { Icon: Dna, position: "bottom-[20%] left-[25%]", delay: 1.5 },
  { Icon: TestTube, position: "bottom-[17%] right-[20%]", delay: 0.8 },
  { Icon: Orbit, position: "top-[52%] right-[8%]", delay: 1.2 },
];

export default function WebinarNotFound() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="relative flex min-h-screen items-center overflow-hidden bg-[#f8faf9] px-5 py-16 text-[#0f1417] sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 "
        style={{
          backgroundImage: "radial-gradient(#6fe0eb 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <motion.section
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <div className="mb-12 inline-flex items-center gap-2 text-sm font-bold tracking-tight text-[#0f1417] lg:mb-16">
            <FlaskConical size={18} strokeWidth={1.8} /> Formula by Umaira
          </div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#0f1417]/65">
            A little lab detour
          </p>
          <h1 className="font-[family-name:var(--font-archivo-black)] text-7xl leading-none tracking-[-0.06em] text-[#0f1417] sm:text-8xl lg:text-[104px]">
            404<span className="text-[#6fe0eb]">.</span>
          </h1>
          <h2 className="mx-auto mt-5 max-w-xl text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-3xl lg:mx-0">
            This formula didn’t make the final batch.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#0f1417]/65 sm:text-base lg:mx-0">
            The webinar may have moved, or this link has a typo. Let’s get you
            back to the science of making something wonderful.
          </p>
          <div className="mt-8 flex justify-center sm:justify-start">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0f1417] px-6 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(15,20,23,0.18)] transition hover:-translate-y-0.5 hover:bg-[#0f1417]/90"
            >
              <MoveUpRight size={15} className="rotate-[-90deg]" /> Return to
              the previous page
            </button>
          </div>
        </motion.section>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative order-1 mx-auto aspect-square w-full max-w-[440px] lg:order-2"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute left-1/2 top-1/2 z-10 flex h-[44%] w-[58%] -translate-x-1/2 -translate-y-1/2 items-center justify-center "
          >
            <Image
              src="/siteimages/fbulogo.png"
              alt="Formula by Umaira"
              width={512}
              height={512}
              priority
              className="h-full w-full object-contain"
            />
          </motion.div>
          {floatingIcons.map(({ Icon, position, delay }, index) => (
            <motion.div
              key={index}
              aria-hidden="true"
              animate={
                reduceMotion ? undefined : { y: [0, -12, 0], rotate: [0, 5, 0] }
              }
              transition={{
                duration: 4 + index * 0.4,
                delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`absolute ${position} text-[#299BA8]/75`}
            >
              <Icon size={32 + (index % 3) * 8} strokeWidth={1.3} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
