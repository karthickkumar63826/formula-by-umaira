import WhyAnimatedContent from "./WhyAnimatedContent";

export default function WhySection({ webinar, themeVariables }) {
  return (
    <section className="relative isolate overflow-hidden border-y border-[var(--webinar-border)] bg-[var(--webinar-background)] px-4 py-16 sm:py-20 lg:py-28">
      <div className="relative mx-auto max-w-6xl">
        <WhyAnimatedContent
          webinar={webinar}
          themeVariables={themeVariables}
        />
      </div>
    </section>
  );
}
