import type { Metadata } from 'next';
import Link from 'next/link';
import { CTAButton } from '@/components/cta-button';
import { Container } from '@/components/container';
import { CTABand } from '@/components/cta-band';
import { FAQSection } from '@/components/faq-section';
import { SectionHeading } from '@/components/section-heading';
import { siteConfig } from '@/data/site-config';

const { businessProfile, faqs, pageContent, processSteps, whyChooseUs } = siteConfig;
const { home: homePageSeo } = businessProfile.seoMetadata.pages;

export const metadata: Metadata = {
  title: homePageSeo.title,
  description: homePageSeo.description,
  alternates: {
    canonical: homePageSeo.canonical
  },
  openGraph: {
    title: homePageSeo.openGraphTitle,
    description: homePageSeo.openGraphDescription
  }
};

const featuredProjects = [
  {
    title: 'Terraced Garden Reset',
    area: 'Ranelagh, Dublin',
    highlight: 'Porcelain patio, soft screening, layered planting',
    mood: 'Calm, modern outdoor lounge'
  },
  {
    title: 'Family-Friendly Back Garden',
    area: 'Lucan, Dublin',
    highlight: 'Artificial grass, fence upgrade, play-safe layout',
    mood: 'Low-maintenance all-season usability'
  },
  {
    title: 'Front Garden Curb Appeal Upgrade',
    area: 'Blackrock, Dublin',
    highlight: 'Pathway paving, planting beds, boundary refresh',
    mood: 'Stronger first impression'
  }
];

const styleBoards = [
  {
    name: 'Contemporary Clean Lines',
    note: 'Porcelain, structured planting, and minimal detailing'
  },
  {
    name: 'Warm Natural Stone',
    note: 'Textured paving and soft perennials for relaxed character'
  },
  {
    name: 'Low-Maintenance Family Garden',
    note: 'Durable surfaces and easy-care planting with year-round structure'
  }
];

export default function Home() {
  return (
    <>
      <section className="gradient-shell section-pad overflow-hidden">
        <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="eyebrow">Landscaper Dublin</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight text-brand-pine sm:text-5xl lg:text-6xl">{pageContent.home.heroTitle}</h1>
            <p className="mt-5 max-w-2xl text-lg text-brand-ink/80 sm:text-xl">{pageContent.home.heroDescription}</p>

            <ul className="check-list mt-7 space-y-3 text-sm sm:text-base">
              {pageContent.home.heroChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="/contact">{businessProfile.ctaLabels.requestQuote}</CTAButton>
              <CTAButton href={businessProfile.phoneHref} variant="secondary">
                {businessProfile.ctaLabels.callNow}
              </CTAButton>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:grid-rows-[220px_180px]">
            <article className="image-tile row-span-2 p-6 text-white">
              <p className="text-xs uppercase tracking-[0.2em] text-brand-sand">Featured Project Mood</p>
              <h2 className="relative mt-2 text-2xl font-semibold">Outdoor Space, Reimagined</h2>
              <p className="relative mt-3 max-w-xs text-sm text-white/90">
                Design-led garden transformation with paving, layered planting, and elegant finish details.
              </p>
            </article>
            <article className="surface-card p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-brand-moss">Quote Turnaround</p>
              <p className="mt-2 text-3xl font-semibold text-brand-pine">1 Business Day</p>
              <p className="mt-2 text-sm text-brand-ink/75">Typical response time for new Dublin landscaping enquiries.</p>
            </article>
            <article className="panel-moss p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-brand-sage">Service Area</p>
              <p className="mt-2 text-xl font-semibold">Dublin & Surrounding Areas</p>
              <p className="mt-2 text-sm text-white/80">Garden design, patios and paving, maintenance, and full transformations.</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="section-pad-tight bg-white">
        <Container>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Project Preview" title="Recent Garden Transformations" description="A portfolio-style snapshot of the types of outcomes Dublin homeowners ask us to deliver." />
            <Link href="/testimonials" className="text-sm font-semibold text-brand-moss hover:text-brand-pine hover:underline">
              {businessProfile.ctaLabels.readTestimonials}
            </Link>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <article key={project.title} className={`surface-card overflow-hidden ${index === 0 ? 'lg:-translate-y-2' : ''}`}>
                <div className="image-tile h-44" aria-hidden="true" />
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-moss">{project.area}</p>
                  <h2 className="mt-2 text-xl font-semibold text-brand-pine">{project.title}</h2>
                  <p className="mt-3 text-sm text-brand-ink/80">{project.highlight}</p>
                  <p className="mt-2 text-sm font-medium text-brand-bark">{project.mood}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad-tight bg-brand-sand/55">
        <Container>
          <SectionHeading eyebrow="Services" title={pageContent.home.servicesTitle} description={pageContent.home.servicesDescription} />
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {businessProfile.services.slice(0, 6).map((service) => (
              <article key={service.slug} className="surface-card p-6">
                <h2 className="text-xl font-semibold text-brand-pine">{service.title}</h2>
                <p className="mt-3 text-sm text-brand-ink/80">{service.summary}</p>
                <p className="mt-3 text-sm text-brand-ink/75">
                  <span className="font-semibold text-brand-pine">Ideal for:</span> {service.bestFor}
                </p>
                <Link href={`/services#${service.slug}`} className="mt-5 inline-flex text-sm font-semibold text-brand-moss hover:text-brand-pine hover:underline">
                  See service details
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad-tight bg-white">
        <Container className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <article className="surface-card p-7 sm:p-8">
            <p className="eyebrow">Before & After Focus</p>
            <h2 className="mt-4 text-3xl font-semibold text-brand-pine">From Tired Plot to Outdoor Retreat</h2>
            <p className="mt-4 text-brand-ink/80">
              Many projects begin with uneven surfaces, patchy lawns, and no clear place to sit. We redesign flow, materials, and planting so the garden becomes a calm extension of the home.
            </p>
            <ul className="check-list mt-5 space-y-2 text-sm text-brand-ink/80">
              <li>Clearer zones for dining, circulation, and relaxation</li>
              <li>Durable surface choices for Dublin weather conditions</li>
              <li>Planting structure that softens edges and adds year-round depth</li>
            </ul>
          </article>
          <article className="surface-card overflow-hidden">
            <div className="grid h-full grid-cols-2">
              <div className="image-tile p-5 text-white">
                <p className="text-xs uppercase tracking-[0.18em] text-brand-sand">Before</p>
                <p className="relative mt-2 text-sm text-white/90">Uneven lawn, cluttered borders, no focal point.</p>
              </div>
              <div className="bg-brand-pine p-5 text-white">
                <p className="text-xs uppercase tracking-[0.18em] text-brand-sage">After</p>
                <p className="mt-2 text-sm text-white/90">Balanced layout, premium patio, and layered soft landscaping.</p>
              </div>
            </div>
          </article>
        </Container>
      </section>

      <section className="section-pad-tight bg-brand-cream">
        <Container>
          <SectionHeading eyebrow="Styles & Finishes" title="Garden Styles We Shape Across Dublin" description="Material and planting direction tailored to property style, maintenance preference, and how you want the space to feel." />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {styleBoards.map((board) => (
              <article key={board.name} className="surface-card p-6">
                <div className="image-tile h-36" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold text-brand-pine">{board.name}</h3>
                <p className="mt-2 text-sm text-brand-ink/80">{board.note}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad-tight bg-brand-sand/50">
        <Container>
          <SectionHeading eyebrow="Process" title={pageContent.home.processTitle} description={pageContent.home.processDescription} />
          <ol className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, index) => (
              <li key={step.title} className="surface-card p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-moss">Step {index + 1}</p>
                <h3 className="mt-2 text-lg font-semibold text-brand-pine">{step.title}</h3>
                <p className="mt-2 text-sm text-brand-ink/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section-pad-tight bg-brand-pine text-white">
        <Container>
          <SectionHeading eyebrow="Why Homeowners Choose Us" title={pageContent.home.safetyTitle} description={pageContent.home.safetyDescription} invert />
          <div className="mt-8 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
            <ul className="space-y-3">
              {whyChooseUs.map((item) => (
                <li key={item} className="rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-white/90">
                  {item}
                </li>
              ))}
            </ul>
            <div className="grid gap-4 sm:grid-cols-2">
              {businessProfile.testimonials.slice(0, 2).map((item) => (
                <article key={item.name} className="rounded-xl border border-white/20 bg-white/10 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-sage">{item.tag}</p>
                  <p className="mt-3 text-sm text-white/85">&ldquo;{item.quote}&rdquo;</p>
                  <p className="mt-4 text-xs text-white/70">
                    {item.name} · {item.area}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <FAQSection title={pageContent.home.faqTitle} description={pageContent.home.faqDescription} items={faqs.home} className="bg-brand-cream" />

      <CTABand title={pageContent.home.ctaBandTitle} text={pageContent.home.ctaBandText} />
    </>
  );
}
