"use client";

import { motion } from "framer-motion";
import { Play, ExternalLink } from "lucide-react";

const VIDEOS = [
  { id: "8atlFgj4Cz4", url: "https://www.youtube.com/watch?v=8atlFgj4Cz4" },
  { id: "cs0TTdoqAJQ", url: "https://www.youtube.com/watch?v=cs0TTdoqAJQ" },
  { id: "tbuYhpXzxxA", url: "https://www.youtube.com/watch?v=tbuYhpXzxxA" },
  { id: "8atlFgj4Cz4", url: "https://www.youtube.com/watch?v=8atlFgj4Cz4" },
];

export default function VideosSection() {
  return (
    <section
      id="videos"
      className="scroll-mt-24 bg-[#f8fefe] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#086473]">
              Videos &amp; Social Proof
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight tracking-[-0.04em] text-[#101b20] sm:text-4xl">
              Watch. Learn. Get inspired.
            </h2>
          </div>
          <a
            href="https://www.youtube.com/@formulabyumaira"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#086473] underline-offset-4 hover:underline"
          >
            View all on YouTube <ExternalLink size={13} />
          </a>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VIDEOS.map(({ id, url }, i) => (
            <motion.a
              key={`${id}-${i}`}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group overflow-hidden rounded-2xl border border-[#77d2df]/30 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-video overflow-hidden bg-[#e7f9f9]">
                <img
                  src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
                  alt="YouTube video thumbnail"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#101b20]/20 transition-colors group-hover:bg-[#101b20]/40">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play
                      size={18}
                      className="ml-0.5 fill-[#086473] text-[#086473]"
                    />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
