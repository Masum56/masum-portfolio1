import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "../data/portfolio";
import { EDITORIAL_EASE, usePrefersReducedMotion } from "../utils/motion";
import { ProjectArtwork } from "./ArtworkPlates";

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
  onInspect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, className = "", onInspect }: ProjectCardProps) {
  const reducedMotion = usePrefersReducedMotion();

  const statusTone =
    project.status === "In Progress"
      ? "border-[#4E85BF]/45 bg-[#4E85BF]/10 text-[#89AACC]"
      : project.status === "Completed"
        ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
        : "border-border bg-[#1A1A1A] text-muted";

  const previewHeight =
    project.layout === "featured"
      ? "h-64 sm:h-80 lg:h-[22rem]"
      : project.layout === "tall"
        ? "h-64 sm:h-80 lg:h-[22rem]"
        : "h-56 sm:h-64";

  return (
    <motion.article
      whileHover={reducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-[#333333] ${className}`}
    >
      <div className={`relative w-full overflow-hidden border-b border-border bg-[#0B0B0B] ${previewHeight}`}>
        <div className="h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.03]">
          <ProjectArtwork artworkId={project.artworkId} />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface/90 to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide ${statusTone}`}
          >
            {project.status}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
            {project.category}
          </p>
          <h3 className="mt-2 font-editorial text-2xl font-normal tracking-tight text-primary sm:text-3xl">
            {project.title}{" "}
            <span className="italic text-muted">— {project.subtitle}</span>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-4">
          <div className="flex min-w-0 flex-wrap gap-2">
            {project.focusAreas.slice(0, 2).map((area) => (
              <span
                key={area}
                className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-[11px] text-muted"
              >
                {area}
              </span>
            ))}
          </div>

          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-primary transition-colors hover:text-[#89AACC]"
            >
              <span>View Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-primary transition-colors hover:text-[#89AACC]"
            >
              <span>Project Brief</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
