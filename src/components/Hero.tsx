import {ArrowRight, ExternalLink} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';
import {PresentationVideo} from '@/src/components/PresentationVideo';

export function Hero() {
  return (
    <section
      id="haut"
      className="pt-4 pb-12 lg:pt-5 lg:pb-16 border-b border-[#DDD6C9]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Premier écran visible avant défilement : vidéo de présentation + partenariat Doctolib juste dessous */}
        <PresentationVideo className="w-full max-w-[700px] xl:max-w-[760px] mx-auto" />

        <div className="mt-4 max-w-[700px] xl:max-w-[760px] mx-auto bg-[#F2EDE4]/85 border border-[#DDD6C9] rounded-[2px] px-4 py-3 sm:px-5 sm:py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="max-w-lg">
            <p className="text-[11px] uppercase tracking-[0.1em] font-semibold text-[#2C4033]">
              {SITE_DATA.doctolib.titre}
            </p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#5F5A52] leading-snug">
              Protocoles élaborés avec des médecins et orientation rapide sur
              Doctolib dès qu’un avis médical est nécessaire.
            </p>
          </div>

          <a
            href={SITE_DATA.doctolib.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#2C4033] border border-[#2C4033] bg-[#FAF8F4] rounded-[2px] hover:bg-[#2C4033] hover:text-[#FAF8F4] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[42px] w-fit"
          >
            <span>{SITE_DATA.doctolib.ctaLabel}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Titre principal, présentation et actions juste en dessous */}
        <div className="mt-10 lg:mt-12 pt-8 border-t border-[#DDD6C9] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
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
