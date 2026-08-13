export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : ""}>
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
          <span className="h-px w-6 bg-gold-dark" />
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-3xl font-bold leading-tight text-forest sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-forest/70 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
