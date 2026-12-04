import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { EXPLORATIONS, type ExplorationPlate } from "../data/portfolio";
import { EDITORIAL_EASE, gsap, usePrefersReducedMotion } from "../utils/motion";
import { ExplorationArtwork } from "./ArtworkPlates";
import { SectionHeading } from "./SectionHeading";

export function Explorations() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activePlate: ExplorationPlate | null =
    activeIndex !== null ? EXPLORATIONS[activeIndex] ?? null : null;

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + EXPLORATIONS.length) % EXPLORATIONS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % EXPLORATIONS.length));
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Parallax columns on tablet/desktop only so mobile remains effortless and lag-free
      mm.add("(min-width: 768px)", () => {
        gsap.to('[data-parallax-col="center"]', {
          y: -48,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        gsap.to('[data-parallax-col="right"]', {
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });

      gsap.from("[data-exploration-card]", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      else if (event.key === "ArrowLeft") showPrev();
      else if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, showNext, showPrev]);

  const leftItems = EXPLORATIONS.filter((item) => item.column === "left");
  const centerItems = EXPLORATIONS.filter((item) => item.column === "center");
  const rightItems = EXPLORATIONS.filter((item) => item.column === "right");

  const renderCard = (plate: ExplorationPlate) => {
    const idx = EXPLORATIONS.findIndex((item) => item.id === plate.id);
    return (
      <motion.button
        key={plate.id}
        type="button"
        data-exploration-card
        whileHover={reducedMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
        onClick={() => setActiveIndex(idx)}
        className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface text-left transition-colors duration-300 hover:border-[#333333]"
        aria-label={`Open exploration ${plate.title} in lightbox`}
      >
        <div className="relative aspect-[5/6] w-full overflow-hidden border-b border-border bg-[#0C0C0C]">
          <div className="h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.04]">
            <ExplorationArtwork artworkId={plate.artworkId} />
          </div>
          <span className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/80 text-muted opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Expand className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-muted">
            <span>{plate.medium}</span>
            <span className="tabular-nums">{plate.index}</span>
          </div>
          <h3 className="mt-2 font-editorial text-2xl font-normal text-primary">
            {plate.title}
          </h3>
        </div>
      </motion.button>
    );
  };

  return (
    <section
      id="explorations"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-border px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Explorations"
            title="Visual & Typography"
            italicWord="Studies"
            description="Abstract creative compositions, typographic experiments, and technology-inspired plates. Click any plate to inspect it in full view."
          />
          <p className="text-xs uppercase tracking-[0.18em] text-muted tabular-nums">
            0{EXPLORATIONS.length} Plates
          </p>
        </div>

        {/* Mobile / Tablet 1-2 col fallback + Desktop 3-col parallax */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 md:items-start">
          <div data-parallax-col="left" className="flex flex-col gap-6">
            {leftItems.map(renderCard)}
          </div>
          <div data-parallax-col="center" className="flex flex-col gap-6 md:mt-12">
            {centerItems.map(renderCard)}
          </div>
          <div data-parallax-col="right" className="flex flex-col gap-6 md:mt-6">
            {rightItems.map(renderCard)}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePlate && activeIndex !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 px-4 py-6 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-border bg-surface md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/85 text-primary transition-colors hover:border-[#3A3A3A]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[5/6] max-h-[65vh] w-full border-b border-border bg-[#0B0B0B] md:col-span-7 md:border-b-0 md:border-r">
                <ExplorationArtwork artworkId={activePlate.artworkId} />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#89AACC]">
                    Plate {activePlate.index} · {activePlate.medium}
                  </p>
                  <h3
                    id="lightbox-title"
                    className="mt-3 font-editorial text-3xl text-primary sm:text-4xl"
                  >
                    {activePlate.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    {activePlate.caption}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                  <span className="text-xs text-muted tabular-nums">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(EXPLORATIONS.length).padStart(2, "0")}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous plate"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors hover:border-[#4E85BF]/60"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next plate"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors hover:border-[#4E85BF]/60"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
