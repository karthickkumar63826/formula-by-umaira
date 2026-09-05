import StoryAnimatedContent from "./StoryAnimatedContent";

export default function StorySection({ data }) {
  const { headline, paragraphs = [], framework = {} } = data;

  if (!headline && !paragraphs.filter(Boolean).length) {
    return null;
  }

  return (
    <section className="relative isolate overflow-hidden bg-[var(--webinar-surface)] px-4 py-16 sm:py-20 lg:py-28">
      {/* SOFT ACCENT GLOW */}

      <div className="relative mx-auto max-w-6xl">
        <StoryAnimatedContent
          headline={headline}
          paragraphs={paragraphs}
          framework={framework}
        />
      </div>
    </section>
  );
}
