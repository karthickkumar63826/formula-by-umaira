"use client";

import { motion } from "framer-motion";

function formatAchievement(text) {
  const match = String(text).match(
    /^((?:Nearly\s+)?[\d,.]+(?:K)?\+?(?:\s+(?:years?|yrs?))?)\s*(.*)$/i,
  );
  return match
    ? { figure: match[1], detail: match[2] }
    : { figure: "", detail: text };
}

export default function TrustIndicators({ achievements = [] }) {
  const items = achievements.filter(Boolean).slice(0, 4);
  if (!items.length) return null;
  const hasCustomerFigure = items.some((item) => /customer/i.test(item));

  return (
    <section className="border-y border-[#6fe0eb]/30 bg-[#0f1417] px-5 py-8 text-white sm:px-8 sm:py-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-white/15 sm:grid-cols-4">
        {items.map((item, index) => {
          const { figure, detail } = formatAchievement(item);
          return (
            <motion.div
              key={`${item}-${index}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="bg-[#0f1417] px-4 py-5 text-center sm:px-5"
            >
              {figure && (
                <p
                  style={{ fontFamily: "var(--font-chelsea-market)" }}
                  className="text-2xl leading-tight text-white sm:text-3xl"
                >
                  {figure}
                </p>
              )}
              <p className="mx-auto mt-2 max-w-[15rem] text-[11px] font-semibold leading-relaxed text-white/85 sm:text-xs">
                {detail || item}
              </p>
            </motion.div>
          );
        })}
      </div>
      {hasCustomerFigure && (
        <p className="mx-auto mt-4 max-w-6xl text-center text-[10px] text-white/55">
          Customer figures refer to Honey N Beaute.
        </p>
      )}
    </section>
  );
}
