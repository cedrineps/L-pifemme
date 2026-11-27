import {ExternalLink} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';
import {PresentationVideo} from '@/src/components/PresentationVideo';

export function Hero() {
  return (
    <section
      id="haut"
      className="pb-6 lg:pb-8 border-b border-[#DDD6C9]"
    >
      {/* Premier écran visible avant défilement : vidéo plein écran + partenariat Doctolib juste dessous */}
      <PresentationVideo fullBleed className="w-full" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mt-4 bg-[#F2EDE4]/85 border border-[#DDD6C9] rounded-[2px] px-4 py-3 sm:px-5 sm:py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="max-w-xl">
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
      </div>
    </section>
  );
}
