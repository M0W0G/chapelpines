import { X } from "lucide-react";

export const viewShots = [
  {
    alt: "CainView landing page for Morehead-Cain candidates",
    height: 900,
    id: "view-shot-cainview-landing",
    src: "/view/view-cainview-landing.png",
    width: 1440,
  },
  {
    alt: "TEV View landing page for Türk Eğitim Vakfı candidates",
    height: 900,
    id: "view-shot-tev-landing",
    src: "/view/view-tev-landing.png",
    width: 1440,
  },
  {
    alt: "CainView candidate answering a timed interview question",
    height: 900,
    id: "view-shot-candidate-answering",
    src: "/view/view-candidate-answering.png",
    width: 1440,
  },
  {
    alt: "CainView committee page listing candidate interview responses",
    height: 1280,
    id: "view-shot-candidate-responses",
    src: "/view/view-candidate-responses.png",
    width: 1440,
  },
] as const;

export function ViewGallery({ closeHref = "#screens" }: { closeHref?: string }) {
  const closeHash = closeHref.startsWith("#") ? closeHref : "#screens";

  return (
    <>
      <div className="mx-auto grid min-w-0 max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
        {viewShots.map((shot) => (
          <figure
            className="flex flex-col border border-[#c5c9bf] bg-[#162820]"
            key={shot.id}
          >
            <a
              aria-label={`View larger: ${shot.alt}`}
              className="group block w-full cursor-zoom-in"
              href={`#${shot.id}`}
            >
              <span className="relative block aspect-16/10 overflow-hidden">
                <img
                  alt={shot.alt}
                  className="absolute inset-0 size-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                  height={shot.height}
                  src={shot.src}
                  width={shot.width}
                />
              </span>
            </a>
          </figure>
        ))}
      </div>

      <script
        dangerouslySetInnerHTML={{
          __html: `document.addEventListener("keydown",function(e){if(e.key==="Escape"&&location.hash.indexOf("#view-shot-")===0)location.hash=${JSON.stringify(closeHash)};});`,
        }}
      />

      {viewShots.map((shot) => (
        <div
          aria-label={shot.alt}
          className="view-lightbox"
          id={shot.id}
          key={shot.id}
          role="dialog"
        >
          <a
            aria-label="Close larger image"
            className="absolute inset-0"
            href={closeHref}
          />
          <div className="view-lightbox-frame">
            <a
              aria-label="Close larger image"
              className="absolute right-3 top-3 z-10 inline-flex size-9 items-center justify-center border border-white/25 bg-[#162820]/85 text-white hover:bg-[#263c33]"
              href={closeHref}
            >
              <X className="size-4" />
            </a>
            <img
              alt={shot.alt}
              height={shot.height}
              src={shot.src}
              width={shot.width}
            />
          </div>
        </div>
      ))}
    </>
  );
}
