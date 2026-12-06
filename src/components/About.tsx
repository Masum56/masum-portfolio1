import { useEffect, useRef } from "react";
import { ArrowUpRight, Download, FileText, GraduationCap, MapPin } from "lucide-react";
import { PERSON } from "../data/portfolio";
import { gsap, usePrefersReducedMotion } from "../utils/motion";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-about-reveal]", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-border px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5" data-about-reveal>
          <SectionHeading
            eyebrow="About"
            title="Curiosity between"
            italicWord="craft & technology"
          />

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 text-[#89AACC]" aria-hidden="true" />
              <span>{PERSON.location}</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs text-muted">
              <span>Languages: {PERSON.languages.join(" · ")}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={PERSON.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-background transition-transform duration-200 hover:bg-white active:scale-[0.98]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View CV</span>
            </a>

            <a
              href={PERSON.cvUrl}
              download={PERSON.cvFileName}
              className="inline-flex items-center gap-2 rounded-full border border-[#2C2C2C] bg-surface px-5 py-2.5 text-xs font-medium text-primary transition-colors duration-200 hover:border-[#4E85BF]/70"
            >
              <Download className="h-3.5 w-3.5 text-[#89AACC]" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <a
              href={PERSON.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2.5 text-xs font-medium text-muted transition-colors duration-200 hover:border-[#3A3A3A] hover:text-primary"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:col-span-7">
          <div data-about-reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            <p className="text-primary/95">
              I&apos;m <span className="font-medium text-primary">{PERSON.fullName}</span> — known as{" "}
              <span className="font-editorial text-xl italic text-primary">Masum</span>, a creative and technology enthusiast driven by how thoughtful design and clear communication shape digital products.
            </p>
            <p>
              With an Electronics Engineering diploma and a Business Studies background, I combine structured technical thinking with digital marketing, visual storytelling, data handling, and AI prompt workflows.
            </p>
          </div>

          {/* Education Block */}
          <div data-about-reveal className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-[#89AACC]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                    Diploma
                  </p>
                </div>
                <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs text-muted tabular-nums">
                  {PERSON.education.graduationYear}
                </span>
              </div>
              <h3 className="mt-4 text-base font-medium text-primary">
                {PERSON.education.degree}
              </h3>
              <p className="mt-1 text-sm text-muted">{PERSON.education.institution}</p>
              <p className="mt-3 border-t border-border pt-3 text-xs text-primary/80 tabular-nums">
                {PERSON.education.result}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-muted">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                    Secondary
                  </p>
                </div>
                <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs text-muted tabular-nums">
                  {PERSON.secondaryEducation.graduationYear}
                </span>
              </div>
              <h3 className="mt-4 text-base font-medium text-primary">
                {PERSON.secondaryEducation.track}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {PERSON.secondaryEducation.institution}
              </p>
              <p className="mt-3 border-t border-border pt-3 text-xs text-primary/80 tabular-nums">
                {PERSON.secondaryEducation.result}
              </p>
            </div>
          </div>

          {/* Learning Interests */}
          <div data-about-reveal>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
              Current Learning &amp; Focus Interests
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {PERSON.learningInterests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-primary/90 transition-colors duration-200 hover:border-[#4E85BF]/50"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
