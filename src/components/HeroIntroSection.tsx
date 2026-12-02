import {ArrowRight} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';

export function HeroIntroSection() {
  return (
    <section className="py-10 lg:py-14 bg-[#FAF8F4] border-b border-[#DDD6C9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Titre principal, présentation et actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(2.2rem,3.8vw,3.35rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#1E1D1A] lg:whitespace-pre-line">
              {SITE_DATA.hero.titre}
            </h1>
            <p className="mt-4 text-base sm:text-[1.0625rem] leading-relaxed text-[#5F5A52] max-w-[58ch]">
              {SITE_DATA.hero.texte}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-5">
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

        {/* 3 repères essentiels de l'institut */}
        <div className="mt-8 pt-8 border-t border-[#DDD6C9]">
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
