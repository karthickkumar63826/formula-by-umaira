"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";

function getImageUrl(image) {
  try {
    const img = typeof image === "string" ? JSON.parse(image) : image;
    return img?.imageUrl || null;
  } catch {
    return null;
  }
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getPrice(w) {
  return w.price && Number(w.price) > 0
    ? new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: w.currency || "INR",
        maximumFractionDigits: 0,
      }).format(Number(w.price))
    : null;
}

export default function WorkshopsSection({ webinars = [] }) {
  const workshops = webinars.slice(0, 3);

  if (!workshops.length) return null;

  const featured = workshops[0];
  const completed = workshops.slice(1);
  const featuredImage = getImageUrl(featured.image);
  const featuredPrice = getPrice(featured);

  return (
    <section
      id="workshops"
      className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-9"
        >
          <div className="mb-3 flex items-center gap-2">
            <span className="h-px w-7 bg-[#77D2DF]" />
            <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#278A99]">
              Learn by doing
            </p>
          </div>

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-black leading-tight tracking-[-0.04em] text-[#101B20] sm:text-4xl">
              Workshops by Formula by Umaira
            </h2>

            <p className="max-w-xs text-sm leading-6 text-[#64777C]">
              Practical learning experiences to help you master cosmetic
              formulation.
            </p>
          </div>
        </motion.div>

        {/* Bento layout */}
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Featured published workshop */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#77D2DF]/50 bg-[#F2FBFC] lg:row-span-2"
          >
            {/* Featured image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E7F7F9] sm:aspect-[16/8] lg:aspect-[16/9]">
              {featuredImage ? (
                <img
                  src={featuredImage}
                  alt={featured.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Sparkles className="h-10 w-10 text-[#77D2DF]" />
                </div>
              )}

              <div className="absolute left-4 top-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#101B20]/75 px-3 py-2 text-[9px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#77D2DF]" />
                  Published Workshop
                </span>
              </div>
            </div>

            {/* Featured content */}
            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#64777C]">
                <span className="flex items-center gap-2">
                  <CalendarDays size={14} className="text-[#278A99]" />
                  {formatDate(featured.startAt)}
                </span>

                <span className="flex items-center gap-2">
                  <Clock size={14} className="text-[#278A99]" />
                  Live Workshop
                </span>
              </div>

              <h3 className="mt-5 max-w-lg text-2xl font-black leading-tight tracking-tight text-[#101B20] sm:text-3xl">
                {featured.title}
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-7 text-[#64777C]">
                Explore practical formulation techniques, understand ingredients
                and learn to create your own beauty products with expert
                guidance.
              </p>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-5 pt-8">
                <div>
                  {featuredPrice && (
                    <>
                      <p className="text-[9px] font-bold uppercase tracking-widest text-[#64777C]">
                        Registration Fee
                      </p>
                      <p className="mt-1 text-2xl font-black text-[#101B20]">
                        {featuredPrice}
                      </p>
                    </>
                  )}
                </div>

                <Link
                  href={`/webinars/${featured.slug}`}
                  className="group/btn inline-flex items-center gap-3 rounded-xl bg-[#77D2DF] px-5 py-3.5 text-sm font-bold text-[#102527] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5FC3D1] shadow-[4px_4px_0px_#000]"
                >
                  Register Now
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                  />
                </Link>
              </div>
            </div>
          </motion.article>

          {/* Completed workshops */}
          {completed.map((w, index) => (
            <motion.article
              key={w.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              className="group flex flex-col justify-between rounded-2xl border border-[#101B20]/10 bg-white p-6 transition-all duration-300 hover:border-[#77D2DF] hover:bg-[#FAFDFD] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#F1F3F3] px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-[#64777C]">
                    <CheckCircle2 size={12} />
                    Completed
                  </span>

                  <span className="text-xs text-[#89969A]">
                    {formatDate(w.startAt)}
                  </span>
                </div>

                <h3 className="mt-6 max-w-md text-xl font-bold leading-snug text-[#101B20] transition-colors group-hover:text-[#278A99] sm:text-2xl">
                  {w.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#64777C]">
                  Explore the workshop details, topics covered and learning
                  experience from this session.
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#101B20]/10 pt-5">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#89969A]">
                  Past Workshop
                </span>

                <Link
                  href={`/webinars/${w.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#278A99] transition-colors hover:text-[#102527]"
                >
                  View Details
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
