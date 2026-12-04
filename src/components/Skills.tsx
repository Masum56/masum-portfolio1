import { useEffect, useRef } from "react";
import { ALL_SKILLS_MARQUEE, SKILL_GROUPS } from "../data/portfolio";
import { gsap, usePrefersReducedMotion } from "../utils/motion";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-skill-group]", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      if (marqueeTrackRef.current) {
        gsap.to(marqueeTrackRef.current, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-border px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Capabilities"
          title="Tools, Craft &"
          italicWord="Disciplines"
          description="Practical areas of focus spanning digital marketing, visual production, AI workflows, and technical foundations."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={group.id}
              data-skill-group
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-gradient" />
                </div>
                <h3 className="mt-4 font-editorial text-2xl font-normal text-primary sm:text-3xl">
                  {group.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {group.description}
                </p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-primary/90"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle GSAP Marquee Strip */}
      <div
        className="relative mt-16 overflow-hidden border-y border-border py-4"
        aria-label="Skills overview ticker"
      >
        <div
          ref={marqueeTrackRef}
          className="flex w-max items-center gap-8 whitespace-nowrap"
        >
          {[...ALL_SKILLS_MARQUEE, ...ALL_SKILLS_MARQUEE].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 text-sm tracking-[0.06em] text-muted"
            >
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-[#4E85BF]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
