import WhyAnimatedContent from "./WhyAnimatedContent";

export default function WhySection({ data }) {
  const { headline, intro = [], problem = {} } = data;

  if (!headline && !intro.length) return null;

  return (
    <section className="relative isolate overflow-hidden bg-[var(--webinar-surface-alt)] px-4 py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            linear-gradient(
              135deg,
              var(--webinar-surface-alt) 0%,
              var(--webinar-surface) 42%,
              var(--webinar-surface-alt) 100%
            ),
            linear-gradient(
              110deg,
              transparent 0%,
              color-mix(in srgb, var(--webinar-accent) 12%, transparent) 45%,
              transparent 75%
            )
          `,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[2px] w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--webinar-secondary), var(--webinar-accent), transparent)",
          opacity: 0.55,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[20%] top-[10%] h-[500px] w-[70%] -rotate-12"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--webinar-accent), transparent)",
          opacity: 0.035,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--webinar-border), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <WhyAnimatedContent
          headline={headline}
          intro={intro}
          problem={problem}
        />
      </div>
    </section>
  );
}
