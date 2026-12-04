import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Explorations } from "./components/Explorations";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Journal } from "./components/Journal";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { SelectedWorks } from "./components/SelectedWorks";
import { Skills } from "./components/Skills";
import { gsap, usePrefersReducedMotion } from "./utils/motion";

export function App() {
  const reducedMotion = usePrefersReducedMotion();
  const [loaded, setLoaded] = useState<boolean>(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (reducedMotion || !progressRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15,
        },
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-background text-primary">
        {/* Scroll progress bar */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left scale-x-0 bg-accent-gradient"
        />

        {!loaded ? <LoadingScreen onComplete={handleLoadComplete} /> : null}

        <Navbar />

        <main id="main-content">
          <Hero ready={loaded} />
          <SelectedWorks />
          <About />
          <Journal />
          <Explorations />
          <Skills />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
