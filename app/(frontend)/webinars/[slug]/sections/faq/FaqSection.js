import FaqAnimatedContent from "./FaqAnimatedContent";

export default function FaqSection({ data }) {
  const { headline, items = [] } = data;

  const validItems = items.filter((item) => item?.question && item?.answer);

  if (!headline && !validItems.length) return null;

  return (
    <section className="relative overflow-hidden bg-[var(--webinar-surface-alt)] px-4 py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 select-none text-[7rem] font-bold leading-none tracking-[-0.08em] text-[var(--webinar-primary)] opacity-[0.025] sm:text-[10rem] lg:text-[14rem]"
      >
        FAQ
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-0 h-full w-px bg-[var(--webinar-border)] opacity-40"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-0 h-full w-px bg-[var(--webinar-border)] opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <FaqAnimatedContent headline={headline} items={validItems} />
      </div>
    </section>
  );
}
