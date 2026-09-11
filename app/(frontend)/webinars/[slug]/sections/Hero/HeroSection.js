import HeroAnimatedContent from "./HeroAnimatedContent";
import WebinarTicker from "../../../../../../components/WebinarTicker";

export default function HeroSection({ data, webinar }) {
  const { tagline, headline, subheadline, emotionalText, image } = data;

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-[var(--webinar-background)]"
    >
      <WebinarTicker webinar={webinar} />
      <div className="relative px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          {/* ================= GRID ================= */}

          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage: `
        linear-gradient(
          to right,
          var(--webinar-primary) 1px,
          transparent 1px
        ),
        linear-gradient(
          to bottom,
          var(--webinar-primary) 1px,
          transparent 1px
        )
      `,
              backgroundSize: "48px 48px",
            }}
          />

          {/* ================= MASTERCLASS ================= */}

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap">
            <span className="block text-[4.5rem] font-bold uppercase leading-none tracking-[-0.07em] text-[var(--webinar-primary)] opacity-[0.035] sm:text-[7rem] lg:text-[10rem]">
              MASTERCLASS
            </span>
          </div>

          {/* ================= SUBTLE CENTER GLOW ================= */}

          <div
            className="absolute left-1/2 top-1/2 h-[350px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background: `
        radial-gradient(
          ellipse,
          var(--webinar-accent),
          transparent 70%
        )
      `,
              opacity: 0.04,
            }}
          />

          {/* ================= TOP ACCENT LINE ================= */}

          <div
            className="absolute left-0 top-0 h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--webinar-secondary), transparent)",
              opacity: 0.25,
            }}
          />

          {/* ================= CORNER ACCENTS ================= */}

          <div className="absolute left-6 top-6 h-12 w-12 border-l border-t border-[var(--webinar-secondary)]/20" />

          <div className="absolute bottom-6 right-6 h-12 w-12 border-b border-r border-[var(--webinar-secondary)]/20" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <HeroAnimatedContent
            tagline={tagline}
            headline={headline}
            subheadline={subheadline}
            emotionalText={emotionalText}
            image={image}
            webinar={webinar}
          />
        </div>
      </div>
      <WebinarTicker webinar={webinar} />
    </section>
  );
}
