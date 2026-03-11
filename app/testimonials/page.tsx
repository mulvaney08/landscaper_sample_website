import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/container';
import { CTABand } from '@/components/cta-band';
import { CTAButton } from '@/components/cta-button';
import { SectionHeading } from '@/components/section-heading';
import { siteConfig } from '@/data/site-config';

const { businessProfile, pageContent, testimonialOutcomes } = siteConfig;
const { testimonials: testimonialsPageSeo } = businessProfile.seoMetadata.pages;

export const metadata: Metadata = {
  title: testimonialsPageSeo.title,
  description: testimonialsPageSeo.description,
  alternates: {
    canonical: testimonialsPageSeo.canonical
  },
  openGraph: {
    title: testimonialsPageSeo.openGraphTitle,
    description: testimonialsPageSeo.openGraphDescription
  }
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="gradient-shell section-pad">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Sample / Demo Testimonials"
            title={pageContent.testimonials.pageTitle}
            description={pageContent.testimonials.pageDescription}
          />
          <p className="mt-6 rounded-2xl border border-brand-stone bg-white/80 p-4 text-sm text-brand-ink/80">{pageContent.testimonials.demoBanner}</p>
        </Container>
      </section>

      <section className="soft-transition section-pad-tight bg-white">
        <Container className="grid gap-5 xl:grid-cols-2">
          {businessProfile.testimonials.map((item, index) => (
            <article key={`${item.name}-${item.tag}`} className="surface-card h-full overflow-hidden">
              <div className="grid gap-0 md:grid-cols-[0.42fr_0.58fr]">
                <div className={`p-6 ${index % 2 === 0 ? 'bg-brand-sand/70' : 'bg-brand-cream'}`}>
                  <p className="inline-flex rounded-full border border-brand-moss/25 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-brand-moss">
                    {item.tag}
                  </p>
                  <p className="mt-4 text-xs uppercase tracking-[0.15em] text-brand-ink/60">Client Goal</p>
                  <p className="mt-2 text-sm text-brand-ink/80">{item.problem}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.15em] text-brand-ink/60">Delivered</p>
                  <p className="mt-2 text-sm text-brand-ink/80">{item.solution}</p>
                </div>

                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.15em] text-brand-ink/60">Result</p>
                  <p className="mt-2 text-lg font-semibold text-brand-pine">{item.outcome}</p>
                  <blockquote className="mt-4 border-l-4 border-brand-sage pl-4 text-brand-ink/80">&ldquo;{item.quote}&rdquo;</blockquote>
                  <p className="mt-4 break-words text-xs text-brand-ink/65">
                    {item.name} · {item.area}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="soft-transition section-pad-tight bg-brand-cream">
        <Container className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <article className="surface-card h-full p-6 sm:p-7">
            <h2 className="text-2xl font-semibold text-brand-pine">{pageContent.testimonials.outcomesTitle}</h2>
            <ul className="check-list mt-5 space-y-2 text-brand-ink/80">
              {testimonialOutcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </article>

          <article className="panel-moss h-full p-6 sm:p-7">
            <h2 className="text-2xl font-semibold">{pageContent.testimonials.urgentHelpTitle}</h2>
            <p className="mt-3 text-white/85">{pageContent.testimonials.urgentHelpDescription}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <CTAButton href="/contact" className="bg-white text-brand-pine hover:bg-brand-sand">
                {businessProfile.ctaLabels.getInTouch}
              </CTAButton>
              <CTAButton href={businessProfile.phoneHref} variant="secondary" className="border-white/35 bg-transparent text-white hover:bg-white/10">
                {businessProfile.ctaLabels.callNow}
              </CTAButton>
            </div>
            <p className="mt-4 text-sm text-white/80">
              Need service details first? Visit{' '}
              <Link href="/services" className="font-semibold text-brand-sage hover:text-white hover:underline">
                services
              </Link>
              .
            </p>
          </article>
        </Container>
      </section>

      <CTABand title={pageContent.testimonials.ctaBandTitle} text={pageContent.testimonials.ctaBandText} />
    </>
  );
}
