import {Check} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';
import {ResilientImage} from '@/src/components/ResilientImage';

export function DiagnosticSection() {
  const photo = SITE_DATA.photos.diagnostic;

  return (
    <section
      id="diagnostic"
      className="py-12 lg:py-16 bg-[#FAF8F4] border-b border-[#DDD6C9]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Colonne gauche : photo + synthèse Offert / À votre choix */}
          <div className="lg:col-span-5 space-y-6">
            <ResilientImage
              src={photo.src}
              alt={photo.alt}
              legende={photo.legende}
              imgClassName="aspect-[4/3]"
            />

            <div className="pt-4 border-t border-[#DDD6C9] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.1em] font-medium text-[#2C4033]">
                  {SITE_DATA.diagnostic.gratuit.titre}
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {SITE_DATA.diagnostic.gratuit.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[#1E1D1A]"
                    >
                      <Check
                        className="w-3.5 h-3.5 text-[#2C4033] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.1em] font-medium text-[#1E1D1A]">
                  {SITE_DATA.diagnostic.payant.titre}
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {SITE_DATA.diagnostic.payant.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[#5F5A52]"
                    >
                      <span aria-hidden="true" className="text-[#5F5A52]">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Colonne droite : présentation et 3 étapes clés */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A] lg:whitespace-pre-line">
              {SITE_DATA.diagnostic.titre}
            </h2>
            <p className="mt-3 text-base text-[#5F5A52] leading-relaxed max-w-[58ch]">
              {SITE_DATA.diagnostic.texte}
            </p>

            <div className="mt-8 divide-y divide-[#DDD6C9] border-t border-b border-[#DDD6C9]">
              {SITE_DATA.diagnostic.etapes.map((etape) => (
                <div key={etape.numero} className="py-4">
                  <h3 className="font-display text-xl font-medium text-[#1E1D1A]">
                    {etape.titre}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[#5F5A52] leading-relaxed">
                    {etape.texte}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
