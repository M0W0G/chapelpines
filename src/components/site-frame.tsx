import { Button } from "@/components/ui/button";

const nav = [
  { href: "/#platforms", label: "Platforms" },
  { href: "/view", label: "View" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#contact", label: "Contact" },
] as const;

export function SiteFrame({
  children,
  current,
  pricingHref = "/#pricing",
  contactHref = "/#contact",
  ctaLabel = "Discuss Your Program",
  ctaHref = "https://calendly.com/brendonjcarroll/30min",
}: {
  children: React.ReactNode;
  current?: "home" | "view";
  pricingHref?: string;
  contactHref?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const links = nav.map((item) => {
    if (item.label === "Pricing") return { ...item, href: pricingHref };
    if (item.label === "Contact") return { ...item, href: contactHref };
    return item;
  });

  return (
    <main className="site-shell min-h-screen overflow-hidden bg-[#eef0eb] text-[#162820]">
      <div
        aria-hidden="true"
        className="ambient-background pointer-events-none fixed inset-0"
      >
        <span className="ambient-blob ambient-blob-one" />
        <span className="ambient-blob ambient-blob-two" />
        <span className="ambient-blob ambient-blob-three" />
      </div>

      <header className="border-b border-[#c5c9bf] px-5 py-4 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 sm:gap-5">
          <a href="/" className="leading-none" aria-label="Chapel Pines Studio home">
            <span className="block font-mono text-xs font-semibold uppercase tracking-[0.28em]">
              CHAPEL PINES
            </span>
            <span className="mt-1 block font-mono text-[0.62rem] uppercase tracking-[0.34em] text-[#687066]">
              STUDIO LLC
            </span>
          </a>
          <nav className="hidden items-center gap-8 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#5b665d] md:flex">
            {links.map((item) => {
              const isCurrent = item.label === "View" && current === "view";
              return (
                <a
                  aria-current={isCurrent ? "page" : undefined}
                  className={`transition hover:text-[#162820] ${isCurrent ? "text-[#162820]" : ""}`}
                  href={item.href}
                  key={item.label}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <Button
            asChild
            className="rounded-none bg-[#162820] px-3 font-mono text-[0.64rem] uppercase tracking-[0.08em] text-white hover:bg-[#263c33] sm:px-4 sm:text-[0.72rem] sm:tracking-[0.12em]"
            size="sm"
          >
            <a href={ctaHref} rel="noreferrer" target="_blank">
              {ctaLabel}
            </a>
          </Button>
        </div>
      </header>

      {children}

      <footer className="border-t border-[#c5c9bf] px-5 py-8 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#687066] sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center">
          <p className="font-semibold text-[#162820]">Chapel Pines Studio LLC</p>
        </div>
      </footer>
    </main>
  );
}
