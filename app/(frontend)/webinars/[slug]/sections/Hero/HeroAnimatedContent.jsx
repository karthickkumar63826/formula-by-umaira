"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Globe2,
  Sun,
  ArrowUpRight,
  ArrowRight,
  FlaskConical,
  Sparkles,
  Star,
  PartyPopper,
  MessageCircle,
  Play,
} from "lucide-react";

import RegistrationModal from "../../../../../../components/RegistrationModal";
import EnquiryModal from "../../../../../../components/EnquiryModal";

const easing = [0.22, 1, 0.36, 1];

/* ---------- ANIMATION VARIANTS ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easing } },
};

const popIn = {
  hidden: { opacity: 0, scale: 0.7, rotate: -5 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 260, damping: 16 },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const floatLoop = {
  animate: {
    y: [0, -6, 0],
    rotate: [0, 4, -2, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },
};

function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    let videoId = "";
    if (parsed.hostname.includes("youtu.be")) {
      videoId = parsed.pathname.slice(1).split("/")[0];
    } else if (
      parsed.pathname.startsWith("/embed/") ||
      parsed.pathname.startsWith("/shorts/")
    ) {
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

export default function HeroAnimatedContent({
  webinar,
  themeVariables,
  headline,
  subheadline,
  heroDetails = {},
  welcomeVideoUrl,
}) {
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const openRegistration = () => setRegistrationOpen(true);

  const price =
    webinar.price && Number(webinar.price) > 0
      ? new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: webinar.currency || "INR",
          maximumFractionDigits: 0,
        }).format(Number(webinar.price))
      : "₹999";

  const classDate = webinar.startAt
    ? new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "long",
        hour: "numeric",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      }).format(new Date(webinar.startAt))
    : "Date to be announced";
  const youtubeEmbedUrl = getYouTubeEmbedUrl(welcomeVideoUrl);

  const details = [
    { icon: CalendarDays, label: "DATE", value: classDate },
    {
      icon: Sun,
      label: "SESSION",
      value: heroDetails.session || "Morning Session",
    },
    {
      icon: Globe2,
      label: "LANGUAGE",
      value: heroDetails.language || "Tamil & English",
    },
    {
      icon: FlaskConical,
      label: "EXPERIENCE",
      value: heroDetails.experience || "No Previous Experience Required",
    },
  ];

  return (
    <motion.main
      initial="hidden"
      animate="visible"
      variants={stagger}
      className="relative w-full max-w-none px-4 lg:pt-5 sm:px-6"
    >
      {/* ================= HERO ================= */}
      <motion.section variants={fadeUp} className="relative">
        {/* HEADLINE + ACCENT COLUMN */}
        <div className="grid gap-8 ">
          <motion.section variants={fadeUp} className="relative w-full">
            <div className="flex w-full flex-col items-center gap-8">
              {/* HEADLINE */}
              <div className="w-full min-w-0">
                <h1
                  className="block w-full text-center text-[clamp(2.1rem,5.4vw,3.6rem)] font-black leading-[1.0] tracking-[-0.05em] text-[var(--webinar-text)]"
                  // style={{
                  //   textShadow: "2px 5px 0px var(--webinar-secondary)",
                  // }}
                >
                  {headline}
                </h1>

                {subheadline && (
                  <p className="mx-auto mt-8 w-full max-w-2xl text-center text-xs font-medium leading-5 text-[var(--webinar-muted-text)] sm:text-sm sm:leading-6">
                    {subheadline}
                    <motion.span
                      className="inline-block text-[var(--webinar-secondary)]"
                      animate={{ rotate: [0, 14, -8, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 3,
                      }}
                    >
                      <PartyPopper size={16} className="inline" />
                    </motion.span>
                  </p>
                )}
              </div>

              {/* KEEP YOUR EXISTING STICKER HERE */}
            </div>
          </motion.section>
          <motion.div
            variants={popIn}
            whileHover={{ scale: 1.04 }}
            className=" sticker-bounce relative w-fit max-w-[780px]  justify-self-center rounded-2xl border-2 border-[var(--webinar-primary)] bg-[var(--webinar-secondary)] p-4 shadow-[6px_7px_0px_var(--webinar-primary)]"
          >
            {/* Animated star */}
            <motion.span
              className="absolute -right-3 -top-3 z-10 flex h-8 w-8 rotate-12 items-center justify-center rounded-full bg-[var(--webinar-accent)] text-white shadow-md"
              animate={{ rotate: [12, -8, 12], scale: [1, 1.1, 1] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Star size={15} fill="currentColor" />
            </motion.span>

            <div className="flex items-center gap-4">
              {/* Price badge */}
              <div className="flex min-w-[100px] shrink-0 flex-col items-center justify-center rounded-xl bg-[var(--webinar-primary)] px-4 py-3 text-white shadow-sm">
                <span className="text-[8px] font-bold uppercase tracking-widest opacity-80">
                  JOIN FOR
                </span>
                <span className="mt-0.5 text-xl font-black leading-tight">
                  {price}
                </span>
              </div>

              {/* Masterclass inclusions */}
              <div className="min-w-0">
                <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--webinar-muted-text)]">
                  YOUR MASTERCLASS INCLUDES
                </p>

                <h2 className="text-sm font-black leading-6 text-[var(--webinar-text)] sm:text-lg">
                  LIVE MASTERCLASS
                  <span className="mx-1.5 text-[var(--webinar-primary)]">
                    +
                  </span>
                  FREE KIT
                  <span className="mx-1.5 text-[var(--webinar-primary)]">
                    +
                  </span>
                  CERTIFICATE
                </h2>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        variants={fadeUp}
        className="relative py-12 sm:py-16 mt-12"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-7 sm:gap-9">
          <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3 sm:grid-cols-2">
            {/* Counsellor CTA */}
            <button
              type="button"
              onClick={() => setEnquiryOpen(true)}
              className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl border border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-4 py-3 text-center text-sm font-extrabold text-[var(--webinar-text)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--webinar-primary)] hover:shadow-lg hover:shadow-black/5 sm:px-5"
            >
              <span className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--webinar-secondary)]/15 text-[var(--webinar-primary)] transition-colors duration-300 group-hover:bg-[var(--webinar-primary)] group-hover:text-white">
                <MessageCircle size={17} />
              </span>
              <span>Talk to a counsellor</span>
              <ArrowRight
                size={16}
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </button>

            {/* Registration CTA */}
            <button
              type="button"
              onClick={openRegistration}
              className="group relative inline-flex min-h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-[var(--webinar-primary)] px-4 py-3 text-center text-sm font-black text-white shadow-lg shadow-[var(--webinar-primary)]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[var(--webinar-primary)]/30 sm:px-5"
            >
              <span className="relative z-10">Register Now</span>
              <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[var(--webinar-primary)] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </span>

              <span className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/10 transition-transform duration-500 group-hover:scale-150" />
            </button>
          </div>

          <div className="relative mx-auto w-full max-w-4xl pt-0 sm:pt-16">
            {/* Floating heading sticker */}
            <div className="-rotate-3 pb-4 sm:absolute sm:-top-1 sm:-left-8 sm:z-20 sm:mb-0 lg:-left-30 lg:-rotate-5 ">
              <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.2em] text-primary/80">
                Before we begin...
              </span>
              <h2 className="text-lg font-black leading-tight text-primary/60 sm:text-xl ">
                Let&apos;s Get to Know Each Other!
              </h2>{" "}
            </div>

            {/* Video frame */}
            <div className="overflow-hidden rounded-2xl  bg-black shadow-[10px_10px_0px_var(--webinar-primary)] sm:rounded-3xl ">
              {youtubeEmbedUrl ? (
                <iframe
                  src={`${youtubeEmbedUrl}${youtubeEmbedUrl.includes("?") ? "&" : "?"}controls=0&modestbranding=1&rel=0&iv_load_policy=3`}
                  title="Welcome video"
                  className="aspect-video w-full"
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <div className="flex aspect-video flex-col items-center justify-center bg-[var(--webinar-surface-alt)] px-5 text-center text-[var(--webinar-muted-text)]">
                  <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--webinar-primary)] text-white">
                    <Play size={18} className="ml-0.5 fill-current" />
                  </span>
                  <p className="text-sm font-bold">Welcome video coming soon</p>
                  <p className="mt-1 text-xs">Meet your masterclass mentor</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ================= MASTERCLASS DETAILS ================= */}

      <motion.section
        id="masterclass-details"
        variants={fadeUp}
        className="relative"
      >
        <div className="">
          {/* Section heading */}
          <div className="mb-8 text-center">
            <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-[var(--webinar-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              MASTERCLASS DETAILS
            </span>

            <h2 className="text-3xl font-black leading-tight tracking-[-0.04em] text-[var(--webinar-text)] sm:text-3xl">
              Everything you need to get started.
            </h2>
          </div>

          {/* Details */}
          <div className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-4">
            {details.map(({ icon: Icon, label, value }, index) => (
              <div
                key={label}
                className="flex items-center gap-4 border-b border-[var(--webinar-border)] py-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--webinar-secondary)]/10 text-[var(--webinar-secondary)]">
                  <Icon size={19} strokeWidth={1.8} />
                </div>

                <div className="min-w-0">
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--webinar-muted-text)]">
                    {label}
                  </p>
                  <p className="mt-1 text-sm font-bold leading-6 text-[var(--webinar-text)]">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ================= REGISTRATION MODAL ================= */}
      {registrationOpen && (
        <RegistrationModal
          slug={webinar.slug}
          onClose={() => setRegistrationOpen(false)}
          themeVariables={themeVariables}
          price={webinar.price}
          startAt={webinar.startAt}
        />
      )}
      {enquiryOpen && (
        <EnquiryModal
          slug={webinar.slug}
          onClose={() => setEnquiryOpen(false)}
          themeVariables={themeVariables}
        />
      )}
    </motion.main>
  );
}
