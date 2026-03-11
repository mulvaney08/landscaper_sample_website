import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/container';
import { CTABand } from '@/components/cta-band';
import { CTAButton } from '@/components/cta-button';
import { SectionHeading } from '@/components/section-heading';
import { siteConfig } from '@/data/site-config';

const { businessProfile, pageContent } = siteConfig;
const { about: aboutPageSeo } = businessProfile.seoMetadata.pages;

export const metadata: Metadata = {
  title: aboutPageSeo.title,
  description: aboutPageSeo.description,
  alternates: {
    canonical: aboutPageSeo.canonical
  },
  openGraph: {
    title: aboutPageSeo.openGraphTitle,
    description: aboutPageSeo.openGraphDescription
  }
};

export default function AboutPage() {
  return (
    <>
      <section className="gradient-shell section-pad">
        <Container className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <SectionHeading
            as="h1"
            eyebrow="About Greenline Landscapes"
            title={pageContent.about.pageTitle}
            description={pageContent.about.pageDescription}
          />

          <aside className="surface-card overflow-hidden">
            <div className="relative h-56">
              <Image
                src="/images/curved-lawn-sunset.png"
                alt="Landscaped garden at sunset with curved lawn and patio lighting"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-moss">Company Overview</p>
              <p className="mt-3 text-brand-ink/80">{businessProfile.aboutCopy.overview}</p>
              <p className="mt-3 text-brand-ink/80">{businessProfile.aboutCopy.experience}</p>
            </div>
          </aside>
        </Container>
      </section>

      <section className="soft-transition section-pad-tight bg-white">
        <Container>
          <SectionHeading eyebrow="Design Philosophy" title="How We Think About Outdoor Transformation" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {businessProfile.aboutCopy.values.map((value) => (
              <article key={value.title} className="surface-card h-full p-6">
                <h2 className="text-xl font-semibold text-brand-pine">{value.title}</h2>
                <p className="mt-3 text-sm text-brand-ink/80">{value.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="soft-transition section-pad-tight bg-brand-cream">
        <Container className="grid gap-5 lg:grid-cols-[1fr_1fr]">
          <article className="surface-card h-full p-6 sm:p-7">
            <h2 className="text-2xl font-semibold text-brand-pine">{pageContent.about.standardsTitle}</h2>
            <ul className="check-list mt-5 space-y-2 text-brand-ink/80">
              {businessProfile.aboutCopy.standards.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="surface-card h-full p-6 sm:p-7">
            <h2 className="text-2xl font-semibold text-brand-pine">{pageContent.about.expectationsTitle}</h2>
            <ul className="check-list mt-5 space-y-2 text-brand-ink/80">
              {businessProfile.aboutCopy.expectations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </Container>
      </section>

      <section className="soft-transition section-pad-tight bg-white">
        <Container className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Local Dublin Service Area" title={pageContent.about.coverageTitle} description={businessProfile.serviceArea.summary} />
            <p className="mt-4 text-brand-ink/80">{businessProfile.serviceArea.extended}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {businessProfile.serviceArea.areas.map((area) => (
                <span key={area} className="rounded-full border border-brand-stone bg-brand-cream px-3 py-1 text-sm text-brand-ink/80">
                  {area}
                </span>
              ))}
            </div>
          </div>

          <article className="panel-moss h-full p-6 sm:p-8">
            <h2 className="text-2xl font-semibold">Planning your own garden upgrade?</h2>
            <p className="mt-3 text-white/85">
              Explore our landscaping services to compare project pathways, then request a tailored quote for your home.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <CTAButton href="/services" className="bg-white text-brand-pine hover:bg-brand-sand">
                {businessProfile.ctaLabels.viewAllServices}
              </CTAButton>
              <CTAButton href="/contact" variant="secondary" className="border-white/30 bg-transparent text-white hover:bg-white/10">
                {businessProfile.ctaLabels.requestQuote}
              </CTAButton>
            </div>
            <p className="mt-4 text-sm text-white/80">
              Want project examples first? Browse{' '}
              <Link href="/testimonials" className="font-semibold text-brand-sage hover:text-white hover:underline">
                testimonial stories
              </Link>
              .
            </p>
          </article>
        </Container>
      </section>

      <CTABand title={pageContent.about.ctaBandTitle} text={pageContent.about.ctaBandText} />
    </>
  );
}
