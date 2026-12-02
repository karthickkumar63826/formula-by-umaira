"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function TestimonialsSection({ data = {} }) {
  const items = (data.items || []).filter((item) => item?.quote && item?.name);
  if (!items.length) return null;

  return (
    <section className="border-y border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[var(--webinar-secondary)]">From previous learners</p>
        <h2 className="mt-3 max-w-3xl text-3xl text-[var(--webinar-text)] sm:text-4xl">{data.headline || "Student experiences"}</h2>
        {data.intro && <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--webinar-muted-text)]">{data.intro}</p>}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {items.map((item, index) => <motion.article key={`${item.name}-${index}`} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .45, delay: index * .07 }} className="overflow-hidden rounded-2xl border border-[var(--webinar-border)] bg-[var(--webinar-background)]">
            {item.videoUrl ? <video controls preload="metadata" poster={item.imageUrl || undefined} className="aspect-video w-full bg-[var(--webinar-image-background)]"><source src={item.videoUrl} /><p>Your browser does not support video playback.</p></video> : item.imageUrl ? <img src={item.imageUrl} alt={`${item.name}, student`} className="aspect-[16/7] w-full object-cover" /> : null}
            <div className="p-6"><Quote aria-hidden="true" className="h-5 w-5 text-[var(--webinar-secondary)]" /><blockquote className="mt-3 text-base leading-7 text-[var(--webinar-text)]">“{item.quote}”</blockquote><p className="mt-5 text-sm font-bold text-[var(--webinar-text)]">{item.name}</p>{item.className && <p className="mt-1 text-xs text-[var(--webinar-muted-text)]">{item.className}</p>}</div>
          </motion.article>)}
        </div>
      </div>
    </section>
  );
}
