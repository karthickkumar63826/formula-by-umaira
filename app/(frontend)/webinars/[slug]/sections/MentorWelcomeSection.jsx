"use client";

import { motion } from "framer-motion";
import { ArrowDown, Play, Sparkles } from "lucide-react";

function getYouTubeEmbedUrl(url) {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    let videoId = "";

    if (parsed.hostname.includes("youtu.be")) {
      videoId = parsed.pathname.slice(1).split("/")[0];
    } else if (parsed.pathname.startsWith("/embed/")) {
      videoId = parsed.pathname.split("/")[2];
    } else if (parsed.pathname.startsWith("/shorts/")) {
      videoId = parsed.pathname.split("/")[2];
    } else {
      videoId = parsed.searchParams.get("v") || "";
    }

    return videoId
      ? `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`
      : null;
  } catch {
    return null;
  }
}

export default function MentorWelcomeSection({ welcomeVideoUrl }) {
  const youtubeEmbedUrl = getYouTubeEmbedUrl(welcomeVideoUrl);

  return (
    <section className="relative overflow-hidden border-y border-[var(--webinar-secondary)]/35  px-5 py-10 sm:px-8">
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "radial-gradient(var(--webinar-primary) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto"
        >
          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-[var(--webinar-muted-text)] sm:text-base">
            Meet Umaira, the cosmetic chemist who will guide you through your
            first formulation. Find out what you&apos;ll learn, how the
            masterclass works and how you can get started without any previous
            experience.
          </p>
        </motion.div>

        <motion.div
          id="mentor-welcome-video"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="scroll-mt-32 mx-auto mt-10 w-full max-w-5xl overflow-hidden rounded-3xl  sm:mt-12 sm:p-4"
        >
          {youtubeEmbedUrl ? (
            <iframe
              src={youtubeEmbedUrl}
              title="Umaira's welcome to the Fast Whitening Serum Formulation Masterclass"
              className="aspect-video w-full rounded-2xl bg-black"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center rounded-2xl bg-[#0f1417] px-6 text-center text-white">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#6fe0eb]/50 bg-[#6fe0eb]/10 text-[#6fe0eb]">
                <Play className="ml-1 h-5 w-5 fill-current" />
              </span>
              <p className="mt-4 text-sm font-bold">
                A personal welcome from Umaira
              </p>
              <p className="mt-1 text-xs text-white/65">
                The YouTube welcome video will appear here.
              </p>
            </div>
          )}
          <p className="px-2 pb-1 pt-4 text-xs font-semibold text-white/80">
            Formula By Umaira <span className="px-1 text-[#6fe0eb]">·</span>{" "}
            Explore the Science. Create with Care.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
