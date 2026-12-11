import CurriculumAnimatedContent from "./CurriculumAnimatedContent";

export default function CurriculumSection({ data }) {
  const { headline, items = [] } = data;

  const validItems = items.filter((item) => item?.title);

  if (!headline && !validItems.length) return null;

  return (
    <section id="curriculum" className="scroll-mt-32 relative isolate overflow-hidden border-y border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-4 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <CurriculumAnimatedContent headline={headline} items={validItems} />
      </div>
    </section>
  );
}
