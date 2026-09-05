"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function WebinarTicker({ webinar }) {
  const price =
    webinar.price && Number(webinar.price) > 0 ? `RS ${webinar.price}` : "FREE";

  const tickerItems = [
    `LIVE WEBINAR`,
    price,
    `${webinar.durationMinutes || 90} MIN MASTERCLASS`,
    "LIMITED SEATS",
    "FORMULA BY UMAIRA",
  ];

  return (
    <div className="relative overflow-hidden border-y border-[#24142b]/10 bg-[#24142b] py-2.5 text-white">
      <motion.div
        className="flex w-max items-center"
        animate={{
          x: ["-50%", "0%"],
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
            <Sparkles className="h-3 w-3 text-[#e9b3c7]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
