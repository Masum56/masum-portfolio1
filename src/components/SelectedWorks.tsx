import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "../data/portfolio";
import { EDITORIAL_EASE, gsap, usePrefersReducedMotion } from "../utils/motion";
import { ProjectArtwork } from "./ArtworkPlates";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function SelectedWorks() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-work-card]", {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const spanMap: Record<ProjectItem["id"], string> = {
    bakihisab: "lg:col-span-7",
    "editorial-system": "lg:col-span-5",
    "growth-playbook": "lg:col-span-6",
    "prompt-studio": "lg:col-span-6",
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative border-t border-border px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Selected Works"
            title="Products & Creative"
            italicWord="Concepts"
            description="Active builds and early conceptual studies — documented transparently with accurate project status and no placeholder metrics."
          />
          <p className="text-xs uppercase tracking-[0.18em] text-muted tabular-nums">
            0{PROJECTS.length} Works
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {PROJECTS.map((project) => (
            <div key={project.id} data-work-card className={spanMap[project.id] ?? "lg:col-span-6"}>
              <ProjectCard project={project} className="h-full" onInspect={setSelectedProject} />
            </div>
          ))}
        </div>
      </div>

      {/* Project Brief Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project brief"
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/80 text-primary transition-colors hover:border-[#3A3A3A]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="h-56 w-full border-b border-border bg-[#0B0B0B] sm:h-64">
                <ProjectArtwork artworkId={selectedProject.artworkId} />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-medium text-primary">
                    {selectedProject.status}
                  </span>
                  <span className="text-xs uppercase tracking-[0.16em] text-muted">
                    {selectedProject.category}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-4 font-editorial text-3xl text-primary sm:text-4xl"
                >
                  {selectedProject.title}{" "}
                  <span className="italic text-muted">— {selectedProject.subtitle}</span>
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {selectedProject.description}
                </p>

                <div className="mt-6">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                    Focus Areas
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-primary/90"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-6 border-t border-border pt-4 text-xs text-muted">
                  Status note: Visual preview is an editorial concept composition; no public live link has been published yet.
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
