"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function WebinarTicker({ webinar }) {
  const price =
    webinar.price && Number(webinar.price) > 0
      ? new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: webinar.currency || "INR",
          maximumFractionDigits: 0,
        }).format(Number(webinar.price))
      : "FREE";

  const tickerItems = [
    "LIVE FORMULATION MASTERCLASS",
    `${price} ALL INCLUSIVE`,
    "FREE KIT + SHIPPING INCLUDED",
    "PRACTICAL FORMULATION LEARNING",
    "FORMULA BY UMAIRA · EXPLORE THE SCIENCE. CREATE WITH CARE.",
  ];

  return (
    <div className="relative overflow-hidden border-y border-[#6fe0eb]/30 bg-[#0f1417] py-3 text-white">
      <motion.div
        className="flex w-max items-center"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          duration: 22,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {[...tickerItems, ...tickerItems, ...tickerItems].map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-5 px-6"
          >
            {" "}
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
              {item}{" "}
            </span>
            <Sparkles className="h-3 w-3 text-[#6fe0eb]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
