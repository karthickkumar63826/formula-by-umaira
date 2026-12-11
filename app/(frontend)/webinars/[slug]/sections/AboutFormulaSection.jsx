const learningSteps = [
  ["Learn", "Understand the science."],
  ["Formulate", "Develop your skills."],
  ["Create", "Put your knowledge into practice."],
  ["Grow", "Explore bigger possibilities."],
];

export default function AboutFormulaSection() {
  return (
    <section className="border-y border-[var(--webinar-secondary)]/30 bg-[var(--webinar-background)] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[var(--webinar-secondary)]">
            About Formula By Umaira
          </p>
          <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[var(--webinar-primary)] sm:text-3xl lg:text-4xl">
            Good Formulators Aren&apos;t Born. They Learn.
          </h2>
          <p className="mt-6 text-base leading-8 text-[var(--webinar-muted-text)] sm:text-lg">
            Formula By Umaira is a cosmetic formulation education platform
            created to make cosmetic science practical, approachable and easy to
            understand. Our vision goes beyond a single masterclass. We want to
            help beginners develop the knowledge and confidence to create their
            own cosmetic products through continuous learning.
          </p>
          <p className="mt-4 text-base leading-8 text-[var(--webinar-muted-text)] sm:text-lg">
            Whether you&apos;re learning for yourself, developing a new skill or
            dreaming of building your own beauty brand, this is where your
            journey can begin.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {learningSteps.map(([title, description], index) => (
            <div
              key={title}
              className="rounded-2xl border border-[var(--webinar-primary)] bg-[var(--webinar-secondary)] p-6 shadow-[6px_7px_0px_var(--webinar-primary)]"
            >
              <span className="text-xs font-bold text-[var(--webinar-primary)]">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-xl font-bold uppercase text-[var(--webinar-text)]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--webinar-muted-text)]">
                {description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm font-bold uppercase tracking-[.14em] text-[var(--webinar-primary)]">
          Formula By Umaira
          <span className="mx-2 text-[var(--webinar-secondary)]">·</span>
          <span className="normal-case tracking-normal">
            Explore the Science. Create with Care.
          </span>
        </p>
      </div>
    </section>
  );
}
