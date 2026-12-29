import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-frame";
import { viewShots } from "@/components/view-gallery";

const platformTypes = [
  {
    title: "Assessment platforms",
    description:
      "Interviews, essays, games, and reviewer scoring.",
  },
  {
    title: "Competition management platforms",
    description:
      "Registration, teams, judging, and more.",
  },
  {
    title: "Workflow automation",
    description:
      "File assembly, data copying, and busywork that currently happens by hand.",
  },
];

const engagementOptions = [
  {
    label: "Planning",
    detail: "Discovery",
    description:
      "If the software need is still unclear, we interview your staff, map how the program runs, and write up three to five recommended projects.",
  },
  {
    label: "Building",
    detail: "One-time",
    description:
      "We build your website or platform in your branding. Typically up and running in a few weeks.",
  },
  {
    label: "Hosting and support",
    detail: "Yearly",
    description:
      "Hosting, support, security updates, setup for each new cycle, and ongoing improvements.",
  },
];

const clients = [
  {
    name: "Morehead-Cain",
    href: "https://www.moreheadcain.org/",
    src: "/client-logos/morehead-cain.svg",
    width: 250,
    height: 26,
    linkClass:
      "flex h-14 w-56 shrink-0 items-center justify-center bg-[#7BAFD4] px-5 transition hover:bg-[#6aa3cc] sm:w-64",
    imageClass: "h-auto w-full",
  },
  {
    name: "National High School Ethics Bowl",
    href: "https://nhseb.org/",
    src: "/client-logos/national-high-school-ethics-bowl.png",
    width: 512,
    height: 512,
    linkClass: "shrink-0 opacity-85 transition hover:opacity-100",
    imageClass: "size-20 object-contain",
  },
  {
    name: "UNC College of Arts and Sciences Parr Center for Ethics",
    href: "https://parrcenter.unc.edu/",
    src: "/client-logos/unc-parr-center-for-ethics.png",
    width: 1015,
    height: 122,
    linkClass:
      "w-64 shrink-0 opacity-85 transition hover:opacity-100 sm:w-72",
    imageClass: "h-auto w-full",
  },
  {
    name: "Türk Eğitim Vakfı",
    href: "https://www.tev.org.tr/homepage/en",
    src: "/client-logos/turk-egitim-vakfi.png",
    width: 512,
    height: 512,
    linkClass: "shrink-0 opacity-85 transition hover:opacity-100",
    imageClass: "size-24 object-contain",
  },
];

const teaserShot = viewShots[0];

function ClientLogoGroup() {
  return (
    <div className="flex min-w-0 flex-wrap items-center justify-center gap-6 sm:gap-12">
      {clients.map((client) => (
        <a
          key={client.name}
          href={client.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Visit ${client.name}`}
          className={client.linkClass}
        >
          <Image
            src={client.src}
            alt={client.name}
            width={client.width}
            height={client.height}
            className={client.imageClass}
          />
        </a>
      ))}
    </div>
  );
}

export function StudioHome() {
  return (
    <SiteFrame current="home">
      <section
        aria-labelledby="serving-heading"
        className="mt-6 px-5 sm:px-8 lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-4 border-y border-[#c5c9bf] bg-[#f8f7f1] py-5 lg:grid-cols-[9rem_minmax(0,1fr)]">
          <p
            id="serving-heading"
            className="text-center font-mono text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#9a6b2f] lg:text-left lg:pl-5"
          >
            Serving
          </p>

          <div className="flex min-w-0 justify-center overflow-hidden">
            <ClientLogoGroup />
          </div>
        </div>
      </section>

      <section
        id="top"
        className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.65fr)] lg:items-end lg:px-10 lg:py-20"
      >
        <div className="min-w-0">
          <h1 className="mb-7 max-w-4xl font-mono text-3xl font-semibold uppercase leading-tight tracking-[0.06em] text-[#162820] sm:text-4xl lg:text-5xl">
            Software for scholarship and educational programs
          </h1>
        </div>

        <div className="min-w-0 border-t border-[#9ea69b] pt-6">
          <p className="font-serif text-xl leading-9 text-[#405047]">
            Custom platforms for scholarship programs, colleges, schools, and
            educational nonprofits, all under your own brand.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-7 h-11 rounded-none bg-[#162820] px-5 font-mono text-xs uppercase tracking-[0.14em] text-white hover:bg-[#263c33]"
          >
            <a
              href="https://calendly.com/brendonjcarroll/30min"
              target="_blank"
              rel="noreferrer"
            >
              Discuss Your Program <ArrowRight />
            </a>
          </Button>
          <a
            href="#platforms"
            className="mt-5 block w-fit font-mono text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#5b665d] underline decoration-[#9ea69b] underline-offset-4 transition hover:text-[#162820]"
          >
            What we build
          </a>
        </div>
      </section>

      <section
        id="platforms"
        className="technical-grid-section border-y border-[#c5c9bf] px-5 py-16 sm:px-8 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-8 lg:grid-cols-[0.68fr_1.32fr]">
            <div className="min-w-0">
              <h2 className="mt-4 max-w-lg text-4xl font-semibold tracking-tighter sm:text-5xl">
                Built around how your organization already runs.
              </h2>
              <p className="mt-5 max-w-md font-serif text-lg leading-8 text-[#405047]">
                Other kinds
                of program software by inquiry.
              </p>
            </div>

            <div className="min-w-0 border-t border-[#9ea69b]">
              {platformTypes.map((platform, index) => (
                <article
                  key={platform.title}
                  className="grid gap-5 border-b border-[#c5c9bf] py-5 lg:grid-cols-[4.5rem_1fr]"
                >
                  <p className="font-mono text-xs font-semibold text-[#687066]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-[-0.035em]">
                      {platform.title}
                    </h3>
                    <p className="mt-2 max-w-3xl font-serif text-lg leading-8 text-[#405047]">
                      {platform.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="view"
        className="border-b border-[#c5c9bf] bg-[#f8f7f1] px-5 py-16 sm:px-8 lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6b2f]">
            Async interview platform
          </p>
          <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-tighter sm:text-5xl">
            View
          </h2>
          <p className="mt-5 max-w-xl font-serif text-lg leading-8 text-[#405047]">
            Your scholarship program is overpaying for generic interview
            software. View is a fully customizable web interview platform built
            around your team and process. Used by over 3,000 students a year.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 h-11 rounded-none bg-[#162820] px-5 font-mono text-xs uppercase tracking-[0.14em] text-white hover:bg-[#263c33]"
          >
            <a href="/view">
              See View <ArrowRight />
            </a>
          </Button>
        </div>

        <a
          aria-label="See View, Chapel Pines interview platform"
          className="group block min-w-0 border border-[#c5c9bf] bg-[#162820]"
          href="/view"
        >
          <span className="relative block aspect-16/10 overflow-hidden">
            <img
              alt={teaserShot.alt}
              className="absolute inset-0 size-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
              height={teaserShot.height}
              src={teaserShot.src}
              width={teaserShot.width}
            />
          </span>
        </a>
        </div>
      </section>

      <section
        id="pricing"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6b2f]">
            Custom software
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tighter sm:text-5xl">
            How an engagement is structured.
          </h2>
          <p className="mt-8 border-t border-[#9ea69b] pt-6 font-serif text-lg leading-8 text-[#405047]">
            Programs often spend their budget on a vendor tool that does not
            match their cycle. Chapel Pines puts the same budget into a platform
            designed around your team.
          </p>
        </div>

        <div className="mt-10 grid gap-px border border-[#c5c9bf] bg-[#c5c9bf] md:grid-cols-3">
          {engagementOptions.map((option) => (
            <div
              key={option.label}
              className="flex flex-col gap-4 bg-[#eef0eb] p-6"
            >
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.03em]">
                  {option.label}
                </h3>
                <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#9a6b2f]">
                  {option.detail}
                </p>
              </div>
              <p className="font-serif text-lg leading-8 text-[#405047]">
                {option.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl border border-[#162820] bg-[#162820] p-6 text-white sm:p-10 lg:p-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#d2a05d]">
            Chapel Pines Studio
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">
            Tell us how your program runs.
          </h2>
          <Button
            asChild
            size="lg"
            className="mt-8 h-11 w-full rounded-none bg-[#f8f7f1] px-5 font-mono text-xs uppercase tracking-[0.14em] text-[#162820] hover:bg-[#e4dfd3] sm:w-auto"
          >
            <a
              href="https://calendly.com/brendonjcarroll/30min"
              target="_blank"
              rel="noreferrer"
            >
              <CalendarDays />
              Schedule a conversation
              <ArrowRight />
            </a>
          </Button>
        </div>
      </section>

    </SiteFrame>
  );
}
