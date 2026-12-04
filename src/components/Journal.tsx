import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { JOURNAL_TOPICS, type JournalTopic } from "../data/portfolio";
import { EDITORIAL_EASE, gsap, usePrefersReducedMotion } from "../utils/motion";
import { SectionHeading } from "./SectionHeading";

export function Journal() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeTopic, setActiveTopic] = useState<JournalTopic | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-journal-row]", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!activeTopic) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveTopic(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTopic]);

  return (
    <section
      id="journal"
      ref={sectionRef}
      className="relative border-t border-border px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Journal"
            title="Editorial Topics &"
            italicWord="Notes"
            description="Ongoing writing outlines and draft explorations across marketing, design craft, AI tooling, and product thinking."
          />
          <p className="text-xs uppercase tracking-[0.18em] text-muted">
            Editorial Topics · Drafts
          </p>
        </div>

        <div className="mt-14 divide-y divide-border border-y border-border">
          {JOURNAL_TOPICS.map((topic) => (
            <button
              key={topic.id}
              type="button"
              data-journal-row
              onClick={() => setActiveTopic(topic)}
              className="group flex w-full flex-col gap-4 py-7 text-left transition-colors duration-200 hover:bg-surface/40 sm:px-4 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-start gap-5 md:items-center">
                <span className="mt-1 text-xs font-medium text-muted tabular-nums md:mt-0">
                  {topic.number}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#89AACC]">
                      {topic.tag}
                    </span>
                    <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-muted">
                      {topic.status}
                    </span>
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl font-normal tracking-tight text-primary transition-colors group-hover:text-white sm:text-3xl">
                    {topic.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center justify-between gap-6 pl-9 md:justify-end md:pl-0">
                <p className="max-w-sm text-sm text-muted line-clamp-2">
                  {topic.summary}
                </p>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted transition-all duration-200 group-hover:border-[#4E85BF]/60 group-hover:text-primary">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Editorial Topic Outline Modal */}
      <AnimatePresence>
        {activeTopic ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="journal-modal-title"
            onClick={() => setActiveTopic(null)}
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-2xl border border-border bg-surface p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveTopic(null)}
                aria-label="Close topic notes"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors hover:border-[#3A3A3A]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2.5">
                <span className="text-xs font-medium text-muted tabular-nums">
                  {activeTopic.number}
                </span>
                <span className="rounded-full border border-border bg-background px-3 py-0.5 text-[11px] uppercase tracking-[0.14em] text-[#89AACC]">
                  {activeTopic.status}
                </span>
              </div>

              <h3
                id="journal-modal-title"
                className="mt-4 font-editorial text-3xl text-primary sm:text-4xl"
              >
                {activeTopic.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {activeTopic.summary}
              </p>

              <div className="mt-6 border-t border-border pt-5">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                  Working Outline
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-primary/90">
                  {activeTopic.outline.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-gradient" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
