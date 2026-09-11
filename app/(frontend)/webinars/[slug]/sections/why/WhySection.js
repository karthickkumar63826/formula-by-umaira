import WhyAnimatedContent from "./WhyAnimatedContent";

export default function WhySection({ data }) {
  const { headline, intro = [] } = data || {};

  if (!headline && !intro.length) return null;

  return (
    <section className="relative isolate overflow-hidden  px-4 py-20 bg-white">
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 select-none whitespace-nowrap">
        <span className="block text-[4.5rem] font-bold uppercase leading-none tracking-[-0.07em] text-[var(--webinar-primary)] opacity-[0.035] sm:text-[7rem] lg:text-[10rem]">
          WHY
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl">
        <WhyAnimatedContent headline={headline} intro={intro} />
      </div>

      {/* Bottom border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--webinar-border), transparent)",
        }}
      />
    </section>
  );
}
