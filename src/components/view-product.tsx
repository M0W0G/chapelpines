import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-frame";
import { ViewGallery } from "@/components/view-gallery";

const pricing = [
  {
    label: "Subscription",
    detail: "Yearly",
    description: "Includes hosting, security updates, and ongoing support.",
  },
  {
    label: "Setup",
    detail: "One-time",
    description:
      "Covers branding, orientation, subdomain setup & more.",
  },
  {
    label: "Custom features",
    detail: "As needed",
    description: "So View can opperate more closely to your program.",
  },
];

export function ViewProduct() {
  return (
    <SiteFrame
      contactHref="#pricing"
      ctaHref="https://calendly.com/brendonjcarroll/30min"
      ctaLabel="Discuss View"
      current="view"
      pricingHref="#pricing"
    >
      <section
        className="technical-grid-section border-b border-[#c5c9bf] px-5 py-12 sm:px-8 lg:px-10 lg:py-16"
        id="top"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6b2f]">
              Async interview platform
            </p>
            <h1 className="mt-4 max-w-xl text-5xl font-semibold tracking-tighter sm:text-6xl lg:text-7xl">
              View
            </h1>
          </div>
          <div className="min-w-0 border-t border-[#9ea69b] pt-6">
            <p className="max-w-xl font-serif text-xl leading-9 text-[#405047]">
              Scholarship programs use View to collect video interviews without a
              live meeting. Every program gets its own
              branded instance.
            </p>
            <div className="mt-8">
            <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#687066]">
                Serving
              </p>
              <p className="font-mono text-3xl font-semibold tracking-[-0.04em] text-[#162820]">
                3,000+
              </p>
              <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#687066]">
                Students per year
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 lg:px-10" id="screens">
        <div className="mx-auto max-w-7xl">
          <ViewGallery closeHref="#screens" />
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 lg:px-10" id="pricing">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-4xl font-semibold tracking-tighter sm:text-5xl">
            Pricing
          </h2>
          <div className="mt-6 border border-[#c5c9bf]">
            {pricing.map((item, index) => (
              <article
                className={`grid gap-4 p-6 sm:grid-cols-[10rem_1fr] ${index > 0 ? "border-t border-[#c5c9bf]" : ""}`}
                key={item.label}
              >
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.03em]">
                    {item.label}
                  </h3>
                  <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#9a6b2f]">
                    {item.detail}
                  </p>
                </div>
                <p className="font-serif text-lg leading-8 text-[#405047]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <Button
              asChild
              size="lg"
              className="h-11 rounded-none bg-[#162820] px-5 font-mono text-xs uppercase tracking-[0.14em] text-white hover:bg-[#263c33]"
            >
              <a
                href="https://calendly.com/brendonjcarroll/30min"
                rel="noreferrer"
                target="_blank"
              >
                Get a quote <ArrowRight />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
