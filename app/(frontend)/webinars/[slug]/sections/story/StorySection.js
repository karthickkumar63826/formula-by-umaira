import StoryAnimatedContent from "./StoryAnimatedContent";

export default function StorySection({ data }) {
  const { headline, paragraphs = [], image = {} } = data || {};
  const hasContent =
    headline || paragraphs.filter(Boolean).length || image?.imageUrl;

  if (!hasContent) return null;

  return (
    <section className="relative isolate overflow-hidden border-y border-[var(--webinar-border)] bg-[var(--webinar-surface-alt)] px-4 py-16 sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute left-20 top-10  select-none whitespace-nowrap">
        <span className="block text-[4.5rem] font-bold uppercase leading-none tracking-[-0.07em] text-[var(--webinar-primary)] opacity-[0.035] sm:text-[7rem] lg:text-[10rem]">
          STORY
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl">
        <StoryAnimatedContent
          headline={headline}
          paragraphs={paragraphs}
          image={image}
          certificateAlt="ISO Certificate"
        />
      </div>
    </section>
  );
}
