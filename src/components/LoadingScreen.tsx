import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PERSON } from "../data/portfolio";
import { EDITORIAL_EASE, usePrefersReducedMotion } from "../utils/motion";

const ROTATING_WORDS = ["Design", "Create", "Inspire"] as const;

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState<number>(() => (reducedMotion ? 100 : 0));
  const [wordIndex, setWordIndex] = useState<number>(0);
  const [visible, setVisible] = useState<boolean>(true);

  useEffect(() => {
    if (reducedMotion) {
      const timer = window.setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 150);
      return () => window.clearTimeout(timer);
    }

    const duration = 1450;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out progression
      const eased = 1 - Math.pow(1 - ratio, 3);
      const value = Math.round(eased * 100);
      setProgress(value);

      if (value < 34) setWordIndex(0);
      else if (value < 68) setWordIndex(1);
      else setWordIndex(2);

      if (ratio < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 220);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [onComplete, reducedMotion]);

  const paddedCounter = String(progress).padStart(3, "0");

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="loading-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.65, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-background px-6 py-8 sm:px-12 sm:py-12"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-muted">
            <span className="font-editorial text-lg tracking-normal text-primary normal-case">
              {PERSON.brand}
            </span>
            <span>{PERSON.location}</span>
          </div>

          <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
            <div className="h-12 overflow-hidden sm:h-16">
              <AnimatePresence mode="wait">
                <motion.p
                  key={ROTATING_WORDS[wordIndex]}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="font-editorial text-4xl italic text-primary sm:text-5xl"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="mt-8 w-full max-w-sm">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-border">
                <div
                  className="h-full bg-accent-gradient transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs tracking-[0.18em] text-muted">
                <span>DIGITAL CREATIVE PORTFOLIO</span>
                <span className="tabular-nums text-primary">{paddedCounter}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-muted">
            <span>{PERSON.identity}</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
