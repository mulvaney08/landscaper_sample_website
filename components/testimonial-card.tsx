type TestimonialCardProps = {
  quote: string;
  name: string;
  area: string;
};

export function TestimonialCard({ quote, name, area }: TestimonialCardProps) {
  return (
    <figure className="surface-card p-6 sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-moss">Sample feedback</p>
      <blockquote className="mt-3 text-brand-ink/80">“{quote}”</blockquote>
      <figcaption className="mt-5 border-t border-brand-stone pt-4 text-sm font-semibold text-brand-pine">
        {name} <span className="font-normal text-brand-ink/75">• {area}</span>
      </figcaption>
    </figure>
  );
}
