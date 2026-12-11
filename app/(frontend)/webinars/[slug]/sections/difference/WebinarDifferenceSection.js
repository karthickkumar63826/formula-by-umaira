import WebinarDifferenceAnimatedContent from "./WebinarDifferenceAnimatedContent";

export default function WebinarDifferenceSection({ data }) {
  const { headline, paragraphs = [] } = data;

  const validParagraphs = paragraphs.filter(Boolean);

  if (!headline && !validParagraphs.length) return null;

  return (
    <section className="relative isolate overflow-hidden border-y border-white/15 bg-[var(--webinar-primary)] px-4 py-16 shadow-[inset_0_1px_0_rgba(255,255,255,.12)] sm:py-20 lg:py-28">

      {/* ================= BACKGROUND DECORATION ================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Large circle */}

        <div className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-white/10" />

        <div className="absolute -right-16 -top-16 h-[300px] w-[300px] rounded-full border border-white/[0.06]" />

        {/* Bottom circle */}

        <div className="absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full border border-white/10" />

        {/* Vertical line */}

        <div className="absolute left-[12%] top-0 h-full w-px bg-white/[0.06]" />

        <div className="absolute right-[12%] top-0 h-full w-px bg-white/[0.06]" />

        {/* Background word */}

        <div className="absolute bottom-[-2rem] left-1/2 -translate-x-1/2 select-none whitespace-nowrap">
          <span className="text-[5rem] font-bold uppercase leading-none tracking-[-0.08em] text-white/[0.035] sm:text-[8rem] lg:text-[11rem]">
            DIFFERENT
          </span>
        </div>
      </div>

      {/* ================= CONTENT ================= */}

      <div className="relative mx-auto max-w-6xl">
        <WebinarDifferenceAnimatedContent
          headline={headline}
          paragraphs={validParagraphs}
        />
      </div>
    </section>
  );
}
