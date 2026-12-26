"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function HomeStickyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 px-3 pb-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <Link
        href="/webinars"
        className="group flex w-full items-center justify-between gap-3 overflow-hidden rounded-2xl bg-[#086473] px-5 py-4 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
      >
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/70">
            Next workshop · 6 Jan 2027
          </p>
          <p className="text-sm font-black text-white">
            Lip Balm Masterclass — ₹99
          </p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#086473] transition group-hover:rotate-45">
          <ArrowUpRight size={18} />
        </span>
      </Link>
    </div>
  );
}
