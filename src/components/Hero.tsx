import {ArrowRight} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';
import {ResilientImage} from '@/src/components/ResilientImage';
import {PresentationVideo} from '@/src/components/PresentationVideo';
import {BrandLogo} from '@/src/components/BrandLogo';

export function Hero() {
  const photo = SITE_DATA.photos.devanture;

  return (
    <section id="haut" className="pt-8 pb-16 lg:pt-10 lg:pb-24 border-b border-[#DDD6C9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <PresentationVideo />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <BrandLogo variant="hero" />

            <p className="text-sm text-[#5F5A52] mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{SITE_DATA.site.signature}</span>
              <span aria-hidden="true">·</span>
              <span>{SITE_DATA.site.adresse.ville}</span>
            </p>

            <h1 className="font-display text-[clamp(2.5rem,4.4vw,4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#1E1D1A] lg:whitespace-pre-line">
              {SITE_DATA.hero.titre}
            </h1>

            <p className="mt-6 text-base sm:text-[1.0625rem] leading-relaxed text-[#5F5A52] max-w-[54ch] lg:whitespace-pre-line">
              {SITE_DATA.hero.texte}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={`#${SITE_DATA.hero.ctaPrincipal.ancre}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#FAF8F4] bg-[#2C4033] rounded-[2px] hover:bg-[#213127] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>{SITE_DATA.hero.ctaPrincipal.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={`#${SITE_DATA.hero.ctaSecondaire.ancre}`}
                className="inline-flex items-center justify-center py-2 text-sm font-medium text-[#1E1D1A] border-b border-[#1E1D1A]/40 hover:border-[#2C4033] hover:text-[#2C4033] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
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

        {/* Clean editorial 3-column highlights without mechanical 01/02/03 counters */}
        <div className="mt-14 lg:mt-20 pt-8 border-t border-[#DDD6C9]">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DDD6C9]">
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
                <h2 className="font-display text-xl font-medium text-[#1E1D1A]">
                  {point.titre}
                </h2>
                <p className="mt-1.5 text-sm text-[#5F5A52] leading-relaxed">
                  {point.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
