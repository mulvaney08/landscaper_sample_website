type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  as?: 'h1' | 'h2';
  invert?: boolean;
};

export function SectionHeading({ eyebrow, title, description, centered = false, as = 'h2', invert = false }: SectionHeadingProps) {
  const HeadingTag = as;
  const eyebrowClass = invert ? 'border-white/30 bg-white/10 text-white' : 'border-brand-moss/30 bg-brand-sand text-brand-moss';
  const titleClass = invert ? 'text-white' : 'text-brand-pine';
  const descriptionClass = invert ? 'text-white/85' : 'text-brand-ink/80';

  return (
    <header className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? (
        <p className={`inline-flex rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${eyebrowClass}`}>
          {eyebrow}
        </p>
      ) : null}
      <HeadingTag className={`display-type mt-4 break-words text-4xl font-semibold leading-tight sm:text-5xl lg:text-[3.15rem] ${titleClass}`}>{title}</HeadingTag>
      {description ? <p className={`mt-4 break-words text-lg leading-relaxed ${descriptionClass}`}>{description}</p> : null}
    </header>
  );
}
