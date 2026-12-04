import { useEffect, useRef } from "react";
import { GraduationCap, MapPin } from "lucide-react";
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

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs text-muted">
            <MapPin className="h-3.5 w-3.5 text-[#89AACC]" aria-hidden="true" />
            <span>{PERSON.location}</span>
          </div>
        </div>

        <div className="flex flex-col gap-10 lg:col-span-7">
          <div data-about-reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            <p className="text-primary/95">
              I&apos;m <span className="font-medium text-primary">{PERSON.fullName}</span> — known as{" "}
              <span className="font-editorial text-xl italic text-primary">Masum</span>, a creative and technology enthusiast driven by how thoughtful design and clear communication shape digital products.
            </p>
            <p>
              With an engineering foundation and an active focus on digital marketing, visual storytelling, and emerging AI workflows, I enjoy turning practical ideas into clear, purposeful digital experiences.
            </p>
          </div>

          {/* Education Block */}
          <div
            data-about-reveal
            className="rounded-2xl border border-border bg-surface p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-[#89AACC]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                    Education
                  </p>
                  <h3 className="mt-0.5 text-base font-medium text-primary sm:text-lg">
                    {PERSON.education.degree}
                  </h3>
                </div>
              </div>
              <span className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted tabular-nums">
                {PERSON.education.graduationYear}
              </span>
            </div>
            <p className="mt-4 border-t border-border pt-4 text-sm text-muted">
              {PERSON.education.institution}
            </p>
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
