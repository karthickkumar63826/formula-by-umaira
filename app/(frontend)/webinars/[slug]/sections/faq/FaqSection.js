import FaqAnimatedContent from "./FaqAnimatedContent";
import { DEFAULT_WEBINAR_FAQ } from "@/constants/webinarFaq";

export default function FaqSection({ data }) {
  const headline = data?.headline || DEFAULT_WEBINAR_FAQ.headline;
  const items = data?.items?.length ? data.items : DEFAULT_WEBINAR_FAQ.items;

  const validItems = items.filter((item) => item?.question && item?.answer);

  if (!headline && !validItems.length) return null;

  return (
    <section
      id="faq"
      className="scroll-mt-32 relative isolate overflow-hidden border-y border-[var(--webinar-secondary)]/30 bg-[var(--webinar-background)] px-4 py-16 sm:py-20 lg:py-28"
    >
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "radial-gradient(var(--webinar-primary) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <FaqAnimatedContent headline={headline} items={validItems} />
      </div>
    </section>
  );
}
