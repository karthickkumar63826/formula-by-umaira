import HeroAnimatedContent from "./HeroAnimatedContent";
import TrustIndicators from "../TrustIndicators";

export default function HeroSection({ data, webinar, themeVariables }) {
  const {
    tagline,
    headline,
    subheadline,
    emotionalText,
    details = {},
    image,
    kitImageUrl,
    kitUnboxingVideoUrl,
    welcomeVideoUrl,
    achievements = [],
  } = data;

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-[var(--webinar-background)]"
    >
      <div className="relative px-5 py-10  ">
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              "radial-gradient(var(--webinar-primary) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl">
          <HeroAnimatedContent
            tagline={tagline || "Explore the Science. Create with Care."}
            headline={headline || "Fast Whitening Serum Formulation"}
            subheadline={subheadline || "Masterclass"}
            emotionalText={
              emotionalText ||
              "We'll send you the ingredients, teach you the formula and guide you through making your very first serum."
            }
            heroDetails={details}
            image={image}
            kitImageUrl={kitImageUrl}
            kitUnboxingVideoUrl={kitUnboxingVideoUrl}
            welcomeVideoUrl={welcomeVideoUrl}
            webinar={webinar}
            themeVariables={themeVariables}
          />
        </div>
      </div>
      <TrustIndicators achievements={achievements} />
    </section>
  );
}
