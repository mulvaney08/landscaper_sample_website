import type { Metadata } from 'next';
import Link from 'next/link';
import { CTAButton } from '@/components/cta-button';
import { ContactForm } from '@/components/contact-form';
import { Container } from '@/components/container';
import { CTABand } from '@/components/cta-band';
import { FAQSection } from '@/components/faq-section';
import { MapPlaceholder } from '@/components/map-placeholder';
import { SectionHeading } from '@/components/section-heading';
import { siteConfig } from '@/data/site-config';

const { businessProfile, contactFlowSteps, faqs, pageContent } = siteConfig;
const { contact: contactPageSeo } = businessProfile.seoMetadata.pages;

export const metadata: Metadata = {
  title: contactPageSeo.title,
  description: contactPageSeo.description,
  alternates: {
    canonical: contactPageSeo.canonical
  },
  openGraph: {
    title: contactPageSeo.openGraphTitle,
    description: contactPageSeo.openGraphDescription
  }
};

export default function ContactPage() {
  return (
    <>
      <section className="gradient-shell section-pad">
        <Container className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
          <div>
            <SectionHeading
              as="h1"
              eyebrow="Contact Greenline Landscapes"
              title={pageContent.contact.pageTitle}
              description={pageContent.contact.pageDescription}
            />
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="/contact">{businessProfile.ctaLabels.startQuoteRequest}</CTAButton>
              <CTAButton href={businessProfile.phoneHref} variant="secondary">
                {businessProfile.ctaLabels.callNow}
              </CTAButton>
            </div>
            <p className="mt-4 text-sm text-brand-ink/75">
              Comparing options first? Review{' '}
              <Link href="/services" className="font-semibold text-brand-moss hover:text-brand-pine hover:underline">
                landscaping services
              </Link>
              .
            </p>
          </div>

          <aside className="panel-moss p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-sage">Quote & Advice</p>
            <p className="mt-2 text-xl font-semibold">{pageContent.contact.emergencyLabel}</p>
            <p className="mt-3 text-white/85">{pageContent.contact.emergencyDescription}</p>
            <a href={businessProfile.phoneHref} className="btn-base mt-5 w-full bg-white text-brand-pine hover:bg-brand-sand">
              {businessProfile.ctaLabels.callNow}
            </a>
          </aside>
        </Container>
      </section>

      <section className="soft-transition section-pad-tight bg-white">
        <Container className="grid gap-8 xl:grid-cols-[1.12fr_0.88fr]">
          <div>
            <ContactForm />
          </div>

          <aside className="space-y-4">
            <div className="surface-card p-6">
              <h2 className="text-xl font-semibold text-brand-pine">Call Us</h2>
              <a href={businessProfile.phoneHref} className="mt-2 inline-block break-words text-lg font-semibold text-brand-moss hover:text-brand-pine hover:underline">
                {businessProfile.phoneDisplay}
              </a>
              <p className="mt-2 text-sm text-brand-ink/80">{pageContent.contact.callCardDescription}</p>
            </div>

            <div className="surface-card p-6">
              <h2 className="text-xl font-semibold text-brand-pine">Opening Hours</h2>
              <ul className="mt-3 space-y-1 text-brand-ink/80">
                {businessProfile.openingHours.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm font-medium text-brand-moss">{pageContent.contact.hoursNote}</p>
            </div>

            <div className="surface-card p-6">
              <h2 className="text-xl font-semibold text-brand-pine">Service Area Coverage</h2>
              <p className="mt-2 text-brand-ink/80">{businessProfile.serviceArea.summary}</p>
              <p className="mt-2 text-sm text-brand-ink/75">{businessProfile.serviceArea.extended}</p>
            </div>
          </aside>
        </Container>
      </section>

      <section className="soft-transition section-pad-tight bg-brand-cream">
        <Container className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="surface-card h-full p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-brand-pine">{pageContent.contact.flowTitle}</h2>
            <ol className="mt-4 space-y-2">
              {contactFlowSteps.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm text-brand-ink/80">
                  <span className="mt-[2px] inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-pine text-xs font-semibold text-white">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="surface-card h-full p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-brand-pine">{pageContent.contact.demoCardTitle}</h2>
            <p className="mt-3 text-sm text-brand-ink/80">{pageContent.contact.demoCardBody}</p>
            <p className="mt-4 text-sm text-brand-ink/75">
              Prefer email?{' '}
              <a href={`mailto:${businessProfile.email}`} className="break-all font-semibold text-brand-moss hover:text-brand-pine hover:underline">
                {businessProfile.email}
              </a>
            </p>
          </article>
        </Container>
      </section>

      <section className="soft-transition section-pad-tight bg-white">
        <Container>
          <MapPlaceholder />
        </Container>
      </section>

      <FAQSection title={pageContent.contact.faqTitle} description={pageContent.contact.faqDescription} items={faqs.contact} className="bg-brand-cream" />

      <CTABand title={pageContent.contact.ctaBandTitle} text={pageContent.contact.ctaBandText} />
    </>
  );
}
