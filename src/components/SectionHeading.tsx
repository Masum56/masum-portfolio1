interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  italicWord,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">
        {eyebrow}
      </p>
      <h2 className="font-editorial text-4xl font-normal leading-[1.08] tracking-tight text-primary sm:text-5xl md:text-[3.5rem]">
        {title}{" "}
        {italicWord ? (
          <span className="italic text-accent-gradient">{italicWord}</span>
        ) : null}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
