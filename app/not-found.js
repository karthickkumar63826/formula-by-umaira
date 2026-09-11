import Link from "next/link";
import { ArrowLeft, ArrowUpRight, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f8fafc] px-6 py-16">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative w-full max-w-xl text-center">
        <div className="mt-7">
          <p className="text-[100px] font-bold leading-none tracking-[-0.09em] text-[#0f1f4b] sm:text-[140px]">
            404
          </p>
        </div>

        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          We couldn&apos;t find that page
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500 sm:text-base">
          The page you&apos;re looking for may have been moved, removed, or the
          link might be incorrect.
        </p>

        <div className="mx-auto mt-7 h-px w-16 bg-slate-200" />

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0f1f4b] px-6 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#172b61] hover:shadow-md sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            Back to home
          </Link>

          <Link
            href="/webinars"
            className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md sm:w-auto"
          >
            Browse webinars
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <p className="mt-8 text-xs text-slate-400">
          Nothing to see here. Let&apos;s get you back on track.
        </p>
      </div>
    </main>
  );
}
