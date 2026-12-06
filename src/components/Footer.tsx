import { ArrowUp, ArrowUpRight, FileText } from "lucide-react";
import { PERSON } from "../data/portfolio";
import { usePrefersReducedMotion } from "../utils/motion";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const reducedMotion = usePrefersReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <footer className="border-t border-border bg-background px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
            className="font-editorial text-3xl tracking-tight text-primary"
          >
            {PERSON.brand}
          </a>
          <p className="text-xs text-muted">
            {PERSON.fullName} · {PERSON.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-4 py-2 text-xs text-primary/90">
            <span className="h-2 w-2 rounded-full bg-accent-gradient" aria-hidden="true" />
            <span>Available for opportunities</span>
          </div>

          <a
            href={PERSON.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs text-muted transition-colors hover:border-[#3A3A3A] hover:text-primary"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={PERSON.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs text-muted transition-colors hover:border-[#3A3A3A] hover:text-primary"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CV</span>
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-[#3A3A3A] hover:text-primary"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center">
        <p className="tabular-nums">
          © {CURRENT_YEAR} {PERSON.brand} All rights reserved.
        </p>
        <p>{PERSON.identity}</p>
      </div>
    </footer>
  );
}
