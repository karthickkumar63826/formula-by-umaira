export default function FormulaFooter({ dark = false }) {
  const foreground = dark ? "text-white" : "text-[var(--webinar-primary)]";

  const muted = dark ? "text-white/60" : "text-[var(--webinar-muted-text)]";

  const border = dark
    ? "border-white/15"
    : "border-[var(--webinar-primary)]/15";

  const background = dark
    ? "bg-[var(--webinar-primary)]"
    : "bg-[var(--webinar-background)]";

  const links = [
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Pricing Policy", href: "/pricing-policy" },
    { label: "Cancellation & Refund Policy", href: "/refund-policy" },
  ];

  return (
    <footer className={`${background} ${foreground}`}>
      <div className="mx-auto max-w-7xl px-6 pt-14 pb-7 sm:px-8 lg:pt-16">
        {/* Main Footer */}
        <div
          className="grid gap-10 border-b pb-10 md:grid-cols-[1.3fr_1fr] md:items-start md:gap-16"
          style={{
            borderColor: dark
              ? "rgba(255,255,255,0.15)"
              : "var(--webinar-primary)",
          }}
        >
          {/* Brand */}
          <div className="max-w-md">
            <p className="text-xl font-extrabold tracking-tight">
              Formula <span className="opacity-65">By Umaira.</span>
            </p>

            <p className={`mt-4 max-w-sm text-sm leading-7 ${muted}`}>
              A space where science meets creativity. Learn the art of cosmetic
              formulation and turn your passion into thoughtfully crafted
              products.
            </p>

            <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] opacity-75">
              Learn. Formulate. Create. Grow.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:justify-self-end">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em]">
              Explore
            </p>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-4"
            >
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-sm transition-opacity duration-200 hover:opacity-60 ${muted}`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-3 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p className={muted}>
            © {new Date().getFullYear()} Formula By Umaira. All Rights Reserved.
          </p>

          <p className={`${muted} tracking-wide`}>
            Cosmetic Formulation Education
          </p>
        </div>
      </div>
    </footer>
  );
}
