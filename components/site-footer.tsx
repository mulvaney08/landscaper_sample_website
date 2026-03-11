import Link from 'next/link';
import { siteConfig } from '@/data/site-config';
import { Container } from './container';

export function SiteFooter() {
  const { businessProfile, navigationLinks, pageContent } = siteConfig;

  return (
    <footer className="border-t border-brand-stone/80 bg-white py-14 text-brand-ink/80">
      <Container className="grid gap-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-semibold text-brand-pine">{businessProfile.name}</p>
          <p className="mt-3 max-w-sm text-sm">{pageContent.footerBlurb}</p>
        </div>

        <nav aria-label="Footer" className="grid gap-2 text-sm">
          {navigationLinks.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-brand-pine">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="text-sm md:text-right">
          <p className="font-semibold text-brand-pine">{businessProfile.phoneDisplay}</p>
          <p className="break-all">{businessProfile.email}</p>
          <p className="mt-4 text-xs text-brand-ink/60">{pageContent.demoNote}</p>
        </div>
      </Container>
    </footer>
  );
}
