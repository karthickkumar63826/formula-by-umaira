import AudienceFitAnimatedContent from "./AudienceFitAnimatedContent";

export default function AudienceFitSection({ data }) {
  const { for: forGroup = {}, notFor: notForGroup = {} } = data;

  const validForItems = forGroup.items?.filter(Boolean) || [];
  const validNotForItems = notForGroup.items?.filter(Boolean) || [];

  const hasFor = forGroup.headline || validForItems.length > 0;
  const hasNotFor = notForGroup.headline || validNotForItems.length > 0;

  if (!hasFor && !hasNotFor) return null;

  return (
    <section className="relative isolate overflow-hidden border-y border-[var(--webinar-border)] bg-[var(--webinar-surface-alt)] px-4 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <AudienceFitAnimatedContent
          forGroup={forGroup}
          notForGroup={notForGroup}
        />
      </div>
    </section>
  );
}
