import FounderAnimatedContent from "./FounderAnimatedContent";

export default function FounderSection({ data }) {
  const {
    headline,
    intro,
    paragraphs = [],
    achievements = [],
    closing = [],
    takeaways = [],
    image,
  } = data;

  const validParagraphs = paragraphs.filter(Boolean);
  const validAchievements = achievements.filter(Boolean);
  const validClosing = closing.filter(Boolean);
  const validTakeaways = takeaways.filter(Boolean);

  if (!headline && !intro && !image?.imageUrl) return null;

  return (
    <section className="scroll-mt-32 relative isolate overflow-hidden border-y border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-4 py-16 sm:py-20 lg:py-28">
      {/* BACKGROUND TEXT */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 top-0 select-none"
      >
        <span className="block text-[5rem] font-bold uppercase leading-none tracking-[-0.08em] text-[var(--webinar-primary)] opacity-[0.035] sm:text-[8rem] lg:text-[11rem]">
          Founder
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <FounderAnimatedContent
          headline={headline}
          intro={intro}
          paragraphs={validParagraphs}
          achievements={validAchievements}
          closing={validClosing}
          takeaways={validTakeaways}
          image={image}
        />
      </div>
    </section>
  );
}
