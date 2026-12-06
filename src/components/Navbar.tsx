import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, PERSON } from "../data/portfolio";
import { EDITORIAL_EASE, usePrefersReducedMotion } from "../utils/motion";

export function Navbar() {
  const reducedMotion = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string, id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4 sm:pt-6">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto flex w-full max-w-3xl items-center justify-between rounded-full border px-4 py-2.5 backdrop-blur-md transition-colors duration-300 sm:px-5 ${
          scrolled
            ? "border-[#2A2A2A] bg-[#0A0A0A]/88 shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
            : "border-border bg-surface/75"
        }`}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home", "home");
          }}
          className="font-editorial text-2xl tracking-tight text-primary transition-opacity hover:opacity-80"
        >
          {PERSON.brand}
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href, item.id);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200 ${
                    isActive ? "text-primary" : "text-muted hover:text-primary"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ duration: reducedMotion ? 0 : 0.32, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#2C2C2C] bg-[#1A1A1A]"
                    />
                  ) : null}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={PERSON.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-border bg-background/60 px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-[#3A3A3A] hover:text-primary sm:inline-flex"
          >
            CV
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact", "contact");
            }}
            className="hidden items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-background transition-transform duration-200 hover:bg-white active:scale-[0.98] sm:inline-flex"
          >
            <span>Say Hi</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-primary transition-colors hover:border-[#333333] md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-menu"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="pointer-events-auto absolute inset-x-4 top-[4.5rem] rounded-2xl border border-border bg-[#0E0E0E]/95 p-4 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href, item.id);
                      }}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                        isActive
                          ? "bg-surface text-primary"
                          : "text-muted hover:bg-surface/60 hover:text-primary"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-gradient" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 flex flex-col gap-2">
              <a
                href={PERSON.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-medium text-primary"
              >
                <span>View CV (PDF)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#contact", "contact");
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-background"
              >
                <span>Say Hi</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
