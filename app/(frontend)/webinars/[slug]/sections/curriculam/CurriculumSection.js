import CurriculumAnimatedContent from "./CurriculumAnimatedContent";

export default function CurriculumSection({ data }) {
  const { headline, items = [] } = data;

  const validItems = items.filter((item) => item?.title);

  if (!headline && !validItems.length) return null;

  return (
    <section className="relative overflow-hidden bg-[var(--webinar-surface)] px-4 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <CurriculumAnimatedContent headline={headline} items={validItems} />
      </div>
    </section>
  );
}
