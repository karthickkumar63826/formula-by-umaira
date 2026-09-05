import TargetAudienceAnimatedContent from "./TargetAudienceAnimatedContent";

export default function TargetAudienceSection({ data }) {
  const { headline, items = [], paragraphs = [] } = data;

  const validItems = items.filter(Boolean);
  const validParagraphs = paragraphs.filter(Boolean);

  if (!headline && !validItems.length) return null;

  return (
    <section className="relative isolate overflow-hidden bg-[var(--webinar-surface-alt)] px-4 py-16 sm:py-20 lg:py-24">
      {/* ================= BACKGROUND ================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/* Subtle grid */}

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(
                var(--webinar-primary) 1px,
                transparent 1px
              ),
              linear-gradient(
                90deg,
                var(--webinar-primary) 1px,
                transparent 1px
              )
            `,
            backgroundSize: "48px 48px",
          }}
        />

        {/* Background word */}

        <div className="absolute right-[-1rem] top-8 select-none overflow-hidden">
          <span className="block text-[5rem] font-bold uppercase leading-none tracking-[-0.08em] text-[var(--webinar-primary)] opacity-[0.04] sm:text-[8rem] lg:text-[11rem]">
            FOR WHO
          </span>
        </div>

        {/* Accent line */}

        <div
          className="absolute left-0 top-0 h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--webinar-secondary), transparent)",
            opacity: 0.15,
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <TargetAudienceAnimatedContent
          headline={headline}
          items={validItems}
          paragraphs={validParagraphs}
        />
      </div>
    </section>
  );
}
