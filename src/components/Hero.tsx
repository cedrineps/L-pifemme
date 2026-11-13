import {ArrowRight} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';
import {ResilientImage} from '@/src/components/ResilientImage';
import {PresentationVideo} from '@/src/components/PresentationVideo';
import {BrandLogo} from '@/src/components/BrandLogo';

export function Hero() {
  const photo = SITE_DATA.photos.devanture;

  return (
    <section id="haut" className="pt-8 pb-14 lg:pt-10 lg:pb-20 border-b border-[#E3DFD7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <PresentationVideo />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <BrandLogo variant="hero" />

            <p className="text-sm text-[#5C5852] mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{SITE_DATA.site.signature}</span>
              <span aria-hidden="true">·</span>
              <span>{SITE_DATA.site.adresse.ville}</span>
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.2vw,3.85rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#1E1D1B]">
              {SITE_DATA.hero.titre}
            </h1>

            <p className="mt-6 text-base sm:text-[1.0625rem] leading-relaxed text-[#5C5852] max-w-[54ch]">
              {SITE_DATA.hero.texte}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`#${SITE_DATA.hero.ctaPrincipal.ancre}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#FAF9F6] bg-[#2E4235] rounded-md hover:bg-[#233329] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>{SITE_DATA.hero.ctaPrincipal.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={`#${SITE_DATA.hero.ctaSecondaire.ancre}`}
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-[#1E1D1B] border border-[#E3DFD7] bg-transparent rounded-md hover:bg-[#F1EFEA] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                {SITE_DATA.hero.ctaSecondaire.label}
              </a>
            </div>
          </div>

          {/* Storefront focal photo */}
          <div className="lg:col-span-6 flex">
            <ResilientImage
              src={photo.src}
              alt={photo.alt}
              legende={photo.legende}
              priority
              className="w-full h-full"
              imgClassName="aspect-[4/3] lg:aspect-auto lg:h-full"
            />
          </div>
        </div>

        {/* Full-width 3-column highlights strip below the split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-[#E3DFD7]">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E3DFD7]">
            {SITE_DATA.hero.pointsForts.map((point, index) => (
              <div
                key={point.titre}
                className={`py-4 md:py-1 ${
                  index === 0
                    ? 'md:pr-8'
                    : index === 1
                      ? 'md:px-8'
                      : 'md:pl-8'
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-medium tabular-nums text-[#5C5852]">
                    0{index + 1}.
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-[#1E1D1B]">
                      {point.titre}
                    </h2>
                    <p className="mt-1 text-sm text-[#5C5852] leading-relaxed">
                      {point.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
