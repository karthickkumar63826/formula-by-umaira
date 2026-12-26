"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Workshops", href: "#workshops" },
  { label: "About Umaira", href: "#founder" },
  { label: "Formulation Book", href: "#book" },
  { label: "Videos", href: "#videos" },
  { label: "FAQ", href: "#faq" },
];

export default function HomeNavbar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="bg-[#77D2DF] px-4 py-2  text-center text-xs  lg:text-sm font-semibold text-slate-950">
        🎉 Next Live Masterclass: 6 Jan 2027 · Lip Balm ·{" "}
        <Link href="/webinars" className="underline underline-offset-2">
          Join for ₹99
        </Link>
      </div>
      <nav className="sticky top-0 z-40 border-b border-[#77d2df]/20 bg-[#1b1b1b]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-7 sm:py-5 lg:px-9">
          <Link href="/" aria-label="Formula by Umaira">
            <img
              src="/siteimages/fbulogo2.png"
              alt="Formula by Umaira"
              className="h-9 w-auto object-contain md:h-12"
            />
          </Link>
          <div className="hidden items-center gap-1 lg:flex">
            {NAV.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                {label}
              </Link>
            ))}
          </div>
          <Link
            href="#workshops"
            className="hidden rounded-xl bg-[#77D2DF] px-5 py-2.5 text-sm font-bold text-slate-950 transition  lg:inline-flex"
          >
            Explore Workshops
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && (
          <div className="border-t border-white/10 bg-[#1b1b1b] px-5 pb-5 pt-3 lg:hidden">
            {NAV.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm font-semibold text-white hover:text-white"
              >
                {label}
              </Link>
            ))}
            <Link
              href="#workshops"
              onClick={() => setOpen(false)}
              className="mt-3 block rounded-xl bg-[#77D2DF] px-5 py-3 text-center text-sm font-bold text-slate-950"
            >
              Explore Workshops
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
