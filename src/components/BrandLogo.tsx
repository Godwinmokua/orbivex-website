interface BrandLogoProps {
  variant?: 'dark' | 'light';
  layout?: 'horizontal' | 'stacked';
  className?: string;
}

/**
 * Displays the supplied ORBIVEX TECHNOLOGIES logo assets without redesigning or replacing the brand mark.
 * - dark: uses supplied dark-background logo (orbivex-logo-dark.png) blended cleanly onto Midnight/Deep Navy.
 * - light: uses supplied light-background logo (orbivex-logo-light.png) blended cleanly onto White/Light surfaces.
 */
export default function BrandLogo({
  variant = 'dark',
  layout = 'horizontal',
  className = '',
}: BrandLogoProps) {
  const logoSrc =
    variant === 'dark'
      ? '/images/orbivex-logo-dark.png'
      : '/images/orbivex-logo-light.png';

  const blendClass = variant === 'dark' ? 'logo-on-dark' : 'logo-on-light';

  if (layout === 'stacked') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <img
          src={logoSrc}
          alt="ORBIVEX TECHNOLOGIES — Innovate. Develop. Elevate."
          className={`h-24 w-auto object-contain select-none ${blendClass}`}
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Circular crop focused cleanly on the supplied ORBIVEX orbital emblem */}
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg flex items-center justify-center">
        <img
          src={logoSrc}
          alt="ORBIVEX Logo Mark"
          className={`h-[76px] w-[76px] max-w-none object-cover object-[50%_18%] select-none ${blendClass}`}
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-bold tracking-[0.06em] ${
            variant === 'dark' ? 'text-white' : 'text-[#0B1220]'
          }`}
        >
          ORBIVE<span className="text-[#2563EB]">X</span>
        </span>
        <span className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#22D3EE]">
          TECHNOLOGIES
        </span>
      </div>
    </div>
  );
}
