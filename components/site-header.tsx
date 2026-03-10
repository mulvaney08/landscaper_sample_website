'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { siteConfig } from '@/data/site-config';
import { Container } from './container';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { businessProfile, navigationLinks } = siteConfig;

  return (
    <header className="sticky top-0 z-30 border-b border-brand-stone/70 bg-brand-cream/95 text-brand-ink backdrop-blur">
      <div className="border-b border-brand-stone/60 bg-brand-sand/70">
        <Container className="flex items-center justify-between py-2 text-xs sm:text-sm">
          <p className="font-medium text-brand-ink/75">Design-led landscaping across Dublin homes and gardens</p>
          <a href={businessProfile.phoneHref} className="font-semibold text-brand-moss hover:text-brand-pine">
            {businessProfile.phoneDisplay}
          </a>
        </Container>
      </div>

      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-tight text-brand-pine" aria-label={`${businessProfile.name} Home`}>
          {businessProfile.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {navigationLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-brand-pine ${
                pathname === item.href ? 'text-brand-pine' : 'text-brand-ink/75'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a href={businessProfile.phoneHref} className="btn-base btn-primary">
            {businessProfile.ctaLabels.callNow}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="rounded-full border border-brand-stone bg-white px-4 py-2 text-sm font-semibold text-brand-pine md:hidden"
        >
          Menu
        </button>
      </Container>

      {open ? (
        <div id="mobile-nav" className="border-t border-brand-stone bg-brand-cream md:hidden">
          <Container className="flex flex-col gap-2 py-4">
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3 py-2 text-sm font-medium ${
                  pathname === item.href ? 'bg-brand-sand text-brand-pine' : 'text-brand-ink/80'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a href={businessProfile.phoneHref} className="btn-base btn-primary mt-2 text-center">
              {businessProfile.ctaLabels.callNow}
            </a>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
