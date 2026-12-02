"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function FrontendMotion({ children }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
      className="min-h-full"
    >
      {children}
    </motion.div>
  );
}
