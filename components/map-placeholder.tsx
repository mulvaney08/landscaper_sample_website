import { siteConfig } from '@/data/site-config';

export function MapPlaceholder() {
  const { businessProfile } = siteConfig;

  return (
    <div
      className="relative min-h-80 overflow-hidden rounded-2xl border border-brand-stone/80 bg-brand-sand p-6"
      role="img"
      aria-label={`Map placeholder for ${businessProfile.serviceArea.label}`}
    >
      <div className="absolute inset-0 opacity-50" aria-hidden="true" style={{
        backgroundImage:
          'radial-gradient(circle at 18% 30%, rgba(45,90,68,0.16), transparent 30%), radial-gradient(circle at 80% 70%, rgba(90,75,62,0.12), transparent 28%)'
      }} />
      <div className="relative mx-auto flex h-full max-w-xl flex-col items-center justify-center text-center">
        <p className="text-lg font-semibold text-brand-pine">Dublin Service Area Map Placeholder</p>
        <p className="mt-2 text-sm text-brand-ink/75">
          Add your preferred map embed here to show {businessProfile.name} coverage across {businessProfile.serviceArea.label}.
        </p>
      </div>
    </div>
  );
}
