import TargetAudienceAnimatedContent from "./TargetAudienceAnimatedContent";

const STATIC_CONTENT = {
  headline: "Whatever Your Background, You Can Start Here.",
  items: [
    {
      title: "Skincare Lovers",
      description: "Discover how the products you love are actually made.",
    },
    {
      title: "Homemakers",
      description: "Learn a new skill and explore new possibilities from home.",
    },
    {
      title: "Students",
      description: "Explore cosmetic science and develop practical knowledge.",
    },
    {
      title: "Working Professionals",
      description: "Discover a new interest beyond your everyday work.",
    },
    {
      title: "Aspiring Entrepreneurs",
      description:
        "Take the first step towards building your own cosmetic brand.",
    },
    {
      title: "Existing Formulators",
      description:
        "Improve your understanding of ingredients and formulation techniques.",
    },
  ],
  paragraphs: [
    "Complete Beginners — Never made a skincare product before? That’s perfectly fine. No chemistry background required. Just bring your curiosity and willingness to learn.",
  ],
};

export default function TargetAudienceSection() {
  const { headline, items, paragraphs } = STATIC_CONTENT;
  const validItems = items.filter((item) => item?.title || item?.description);
  const validParagraphs = paragraphs.filter(Boolean);

  return (
    <section className="relative isolate overflow-hidden border-y border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-4 py-16 sm:py-20 lg:py-28">
      <div className="relative ">
        <TargetAudienceAnimatedContent
          headline={headline}
          items={validItems}
          paragraphs={validParagraphs}
        />
      </div>
    </section>
  );
}
