import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { PERSON } from "../data/portfolio";
import { EDITORIAL_EASE, gsap, usePrefersReducedMotion } from "../utils/motion";
import { VideoBackground } from "./VideoBackground";

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [roleIndex, setRoleIndex] = useState<number>(0);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSON.roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  useEffect(() => {
    if (!ready || reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.055,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-5 pb-10 pt-28 sm:px-8 sm:pt-32 lg:px-12"
    >
      <VideoBackground src={PERSON.hlsVideoUrl} reducedMotion={reducedMotion} />

      <div aria-hidden="true" className="h-2" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <p
          data-hero-reveal
          className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted sm:text-xs"
        >
          {PERSON.eyebrow}
        </p>

        <div data-hero-reveal className="mt-4 flex items-baseline gap-3">
          <span className="font-editorial text-5xl tracking-tight text-primary sm:text-6xl md:text-7xl">
            {PERSON.brand}
          </span>
        </div>

        <h1
          data-hero-reveal
          className="mt-3 font-editorial text-4xl font-normal leading-[1.05] tracking-tight text-primary sm:text-6xl md:text-7xl"
        >
          Creative Ideas.{" "}
          <span className="italic text-accent-gradient">Digital Impact.</span>
        </h1>

        {/* Cycling role */}
        <div
          data-hero-reveal
          className="mt-5 flex h-8 items-center justify-center overflow-hidden rounded-full border border-border bg-surface/80 px-4 backdrop-blur-sm"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={PERSON.roles[roleIndex]}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="text-xs font-medium tracking-[0.14em] text-primary/90 uppercase"
            >
              {PERSON.roles[roleIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        <p
          data-hero-reveal
          className="mt-6 max-w-2xl text-base font-normal text-primary/90 sm:text-lg"
        >
          {PERSON.supportingStatement}
        </p>

        <p
          data-hero-reveal
          className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted sm:text-base"
        >
          {PERSON.intro}
        </p>

        <div
          data-hero-reveal
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#work");
            }}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-background transition-transform duration-200 hover:bg-white active:scale-[0.98]"
          >
            <span>Explore My Work</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#contact");
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#2C2C2C] bg-surface/80 px-6 py-3 text-sm font-medium text-primary backdrop-blur-sm transition-colors duration-200 hover:border-[#4E85BF]/70 hover:bg-surface"
          >
            <span>Let&apos;s Connect</span>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 mt-10 flex flex-col items-center gap-2 text-muted">
        <a
          href="#work"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#work");
          }}
          className="group inline-flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-primary"
          aria-label="Scroll to selected works"
        >
          <span>Scroll</span>
          <motion.span
            animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface/70 group-hover:border-[#3A3A3A]"
          >
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.span>
        </a>
      </div>
    </section>
  );
}
