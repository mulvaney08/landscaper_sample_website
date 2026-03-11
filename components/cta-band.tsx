import { siteConfig } from '@/data/site-config';
import { CTAButton } from './cta-button';
import { Container } from './container';

type CTABandProps = {
  title: string;
  text: string;
};

export function CTABand({ title, text }: CTABandProps) {
  const { businessProfile } = siteConfig;

  return (
    <section className="section-pad-tight bg-brand-cream">
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-brand-stone/80 bg-brand-pine px-7 py-10 text-white sm:px-10">
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10" aria-hidden="true" />
          <div className="absolute -bottom-16 left-20 h-40 w-40 rounded-full bg-brand-sage/30" aria-hidden="true" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="inline-flex rounded-full border border-white/25 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-sage">
                Start Your Garden Project
              </p>
              <h2 className="display-type mt-3 break-words text-3xl font-semibold sm:text-4xl">{title}</h2>
              <p className="mt-3 max-w-2xl break-words text-white/85">{text}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <CTAButton href="/contact" className="w-full bg-white text-brand-pine hover:bg-brand-sand sm:w-auto">
                {businessProfile.ctaLabels.getFastQuote}
              </CTAButton>
              <CTAButton
                href={businessProfile.phoneHref}
                variant="secondary"
                className="w-full border-white/40 bg-transparent text-white hover:bg-white/10 sm:w-auto"
              >
                {businessProfile.ctaLabels.callNow}
              </CTAButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
