import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Download, FileText, Mail, MapPin, Phone } from "lucide-react";
import { PERSON } from "../data/portfolio";
import { gsap, usePrefersReducedMotion } from "../utils/motion";

export function Contact() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const ambientRef = useRef<HTMLDivElement | null>(null);

  const [copied, setCopied] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-contact-reveal]", {
        y: 26,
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

      if (ambientRef.current) {
        gsap.to(ambientRef.current, {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; user can click the mailto link directly
    }
  };

  const handleMailtoSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const resolvedSubject = subject.trim() || "Portfolio Inquiry";
    const bodyLines = [
      name.trim() ? `From: ${name.trim()}` : "",
      "",
      message.trim() || "Hi Masum, I'd like to connect regarding a project.",
    ]
      .filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""))
      .join("\n");

    const mailtoUrl = `mailto:${PERSON.email}?subject=${encodeURIComponent(
      resolvedSubject
    )}&body=${encodeURIComponent(bodyLines)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-border px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      {/* Subtle atmospheric background motion */}
      <div
        ref={ambientRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-[28rem] opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 45%, rgba(78, 133, 191, 0.14) 0%, rgba(10, 10, 10, 0) 75%)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6" data-contact-reveal>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">
            Contact
          </p>
          <h2 className="font-editorial text-4xl font-normal leading-[1.08] tracking-tight text-primary sm:text-5xl md:text-[3.5rem]">
            Have an idea?{" "}
            <span className="italic text-accent-gradient">
              Let&apos;s create something meaningful.
            </span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Reach out directly via email or phone for digital marketing, visual design, or collaborative creative projects.
          </p>

          <div className="mt-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-5 py-4">
              <a
                href={`mailto:${PERSON.email}`}
                className="inline-flex items-center gap-3 text-sm text-primary transition-colors hover:text-[#89AACC] sm:text-base"
              >
                <Mail className="h-4 w-4 text-[#89AACC]" aria-hidden="true" />
                <span>{PERSON.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs text-muted transition-colors hover:border-[#3A3A3A] hover:text-primary"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#89AACC]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={`tel:${PERSON.phone}`}
              className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-4 text-sm text-primary transition-colors hover:border-[#333333] hover:text-[#89AACC] sm:text-base"
            >
              <Phone className="h-4 w-4 text-[#89AACC]" aria-hidden="true" />
              <span className="tabular-nums">{PERSON.phone}</span>
            </a>

            <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-4 text-sm text-muted sm:text-base">
              <MapPin className="h-4 w-4 text-[#89AACC]" aria-hidden="true" />
              <span>{PERSON.fullAddress}</span>
            </div>

            <a
              href={PERSON.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-5 py-4 text-sm text-primary transition-colors hover:border-[#333333] hover:text-[#89AACC] sm:text-base"
            >
              <span className="inline-flex items-center gap-3">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current text-[#89AACC]"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn Profile</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
            </a>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-5 py-4">
              <a
                href={PERSON.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm text-primary transition-colors hover:text-[#89AACC] sm:text-base"
              >
                <FileText className="h-4 w-4 text-[#89AACC]" aria-hidden="true" />
                <span>Curriculum Vitae (PDF)</span>
              </a>

              <a
                href={PERSON.cvUrl}
                download={PERSON.cvFileName}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs text-muted transition-colors hover:border-[#3A3A3A] hover:text-primary"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download</span>
              </a>
            </div>
          </div>
        </div>

        {/* Functional mailto composer (honest fallback — no fake backend submission) */}
        <div className="lg:col-span-6" data-contact-reveal>
          <form
            onSubmit={handleMailtoSubmit}
            className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h3 className="font-editorial text-2xl text-primary">
                Compose a message
              </h3>
              <span className="text-[11px] uppercase tracking-[0.16em] text-muted">
                Opens Email App
              </span>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium uppercase tracking-[0.14em] text-muted"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-primary placeholder:text-muted/60 focus:border-[#4E85BF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium uppercase tracking-[0.14em] text-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project, collaboration, or inquiry"
                  className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-primary placeholder:text-muted/60 focus:border-[#4E85BF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-[0.14em] text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a brief note about your idea..."
                  className="mt-2 w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm text-primary placeholder:text-muted/60 focus:border-[#4E85BF] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-background transition-transform duration-200 hover:bg-white active:scale-[0.99]"
              >
                <span>Open in Email Client</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
