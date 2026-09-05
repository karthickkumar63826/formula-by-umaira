import AudienceFitAnimatedContent from "./AudienceFitAnimatedContent";

export default function AudienceFitSection({ data }) {
  const { for: forGroup = {}, notFor: notForGroup = {} } = data;

  const validForItems = forGroup.items?.filter(Boolean) || [];
  const validNotForItems = notForGroup.items?.filter(Boolean) || [];

  const hasFor = forGroup.headline || validForItems.length > 0;
  const hasNotFor = notForGroup.headline || validNotForItems.length > 0;

  if (!hasFor && !hasNotFor) return null;

  return (
    <section className="relative overflow-hidden bg-[var(--webinar-surface-alt)] px-4 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <AudienceFitAnimatedContent
          forGroup={forGroup}
          notForGroup={notForGroup}
        />
      </div>
    </section>
  );
}
