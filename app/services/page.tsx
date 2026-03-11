import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/container';
import { CTABand } from '@/components/cta-band';
import { CTAButton } from '@/components/cta-button';
import { FAQSection } from '@/components/faq-section';
import { SectionHeading } from '@/components/section-heading';
import { siteConfig } from '@/data/site-config';

const { businessProfile, faqs, pageContent } = siteConfig;
const { services: servicesPageSeo } = businessProfile.seoMetadata.pages;

export const metadata: Metadata = {
  title: servicesPageSeo.title,
  description: servicesPageSeo.description,
  alternates: {
    canonical: servicesPageSeo.canonical
  },
  openGraph: {
    title: servicesPageSeo.openGraphTitle,
    description: servicesPageSeo.openGraphDescription
  }
};

const serviceBySlug = new Map(businessProfile.services.map((service) => [service.slug, service]));
const serviceCategoryImages = ['/images/garden-pathway.png', '/images/patio-firepit-evening.png', '/images/curved-lawn-sunset.png', '/images/patio-lawn-dusk.png'];

export default function ServicesPage() {
  return (
    <>
      <section className="gradient-shell section-pad">
        <Container className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <SectionHeading
            as="h1"
            eyebrow="Services"
            title={pageContent.services.pageTitle}
            description={pageContent.services.pageDescription}
          />

          <aside className="panel-moss p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-sage">Project Advice</p>
            <h2 className="mt-2 text-2xl font-semibold">{pageContent.services.emergencyTitle}</h2>
            <p className="mt-3 text-white/85">{pageContent.services.emergencyDescription}</p>
            <a href={businessProfile.phoneHref} className="btn-base mt-5 w-full bg-white text-brand-pine hover:bg-brand-sand">
              {businessProfile.ctaLabels.callForAdvice}
            </a>
          </aside>
        </Container>
      </section>

      <section className="soft-transition section-pad-tight bg-white">
        <Container>
          <SectionHeading eyebrow="Browse by Outcome" title={pageContent.services.categoriesTitle} description={pageContent.services.categoriesDescription} />
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {businessProfile.serviceCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="rounded-xl border border-brand-stone/80 bg-brand-cream px-4 py-3 text-sm font-semibold text-brand-pine transition hover:bg-brand-sand"
              >
                {category.title}
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section className="soft-transition section-pad-tight bg-brand-cream">
        <Container className="space-y-6">
          {businessProfile.serviceCategories.map((category, index) => (
            <section id={category.id} key={category.id} className="surface-card overflow-hidden">
              <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.08fr_0.92fr]">
                <div>
                  <p className="eyebrow">{`Category ${index + 1}`}</p>
                  <h2 className="mt-4 text-3xl font-semibold text-brand-pine">{category.title}</h2>
                  <p className="mt-3 text-brand-ink/80">{category.intro}</p>
                </div>

                <div className="relative min-h-64 overflow-hidden rounded-2xl p-6 text-white">
                  <Image
                    src={serviceCategoryImages[index % serviceCategoryImages.length]}
                    alt={`${category.title} inspiration image`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/40 to-black/15" />
                  <p className="relative text-xs uppercase tracking-[0.18em] text-brand-sand">Best for</p>
                  <p className="relative mt-3 text-sm text-white/90">
                    Homeowners who want lasting quality, polished presentation, and practical day-to-day usability.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 border-t border-brand-stone/70 bg-white p-6 sm:p-8 lg:grid-cols-[1.18fr_0.82fr]">
                <div className="grid gap-4 md:grid-cols-2">
                  {category.serviceSlugs.map((slug) => {
                    const service = serviceBySlug.get(slug);
                    if (!service) return null;

                    return (
                      <article id={service.slug} key={service.slug} className="rounded-2xl border border-brand-stone/80 bg-brand-cream p-5 h-full flex flex-col">
                        <h3 className="text-xl font-semibold text-brand-pine">{service.title}</h3>
                        <p className="mt-2 text-sm text-brand-ink/80">{service.summary}</p>

                        <div className="mt-4 rounded-xl border border-brand-stone/70 bg-white p-4">
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-moss">Ideal for</p>
                          <p className="mt-2 text-sm text-brand-ink/80">{service.bestFor}</p>
                        </div>

                        <div className="mt-4">
                          <p className="text-sm font-semibold text-brand-pine">Typical project triggers</p>
                          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-brand-ink/80">
                            {service.typicalProblems.map((problem) => (
                              <li key={problem}>{problem}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-auto pt-5 flex flex-wrap gap-2">
                          <CTAButton href="/contact">{service.quoteCtaLabel}</CTAButton>
                        </div>
                      </article>
                    );
                  })}
                </div>

                <aside className="space-y-3 rounded-2xl border border-brand-stone/70 bg-brand-sand/70 p-5">
                  <p className="text-sm font-semibold text-brand-pine">Category FAQ</p>
                  {category.faqs.map((item) => (
                    <details key={item.question} className="rounded-xl border border-brand-stone/70 bg-white px-4 py-3">
                      <summary className="cursor-pointer text-sm font-semibold text-brand-pine">{item.question}</summary>
                      <p className="mt-2 text-sm text-brand-ink/80">{item.answer}</p>
                    </details>
                  ))}
                </aside>
              </div>
            </section>
          ))}
        </Container>
      </section>

      <FAQSection title={pageContent.services.faqTitle} description={pageContent.services.faqDescription} items={faqs.services} className="soft-transition bg-white" />

      <CTABand title={pageContent.services.ctaBandTitle} text={pageContent.services.ctaBandText} />
    </>
  );
}
