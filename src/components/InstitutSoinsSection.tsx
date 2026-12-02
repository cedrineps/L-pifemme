import {useEffect, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';
import {ResilientImage} from '@/src/components/ResilientImage';

interface InstitutSoinsSectionProps {
  onSelectSoinForBooking: (soinTitre: string) => void;
}

type ActiveTab = 'soins' | 'institut';

export function InstitutSoinsSection({
  onSelectSoinForBooking,
}: InstitutSoinsSectionProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('soins');

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#institut') {
        setActiveTab('institut');
      } else if (window.location.hash === '#soins') {
        setActiveTab('soins');
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const photoSoin = SITE_DATA.photos.soin;
  const photoAccueil = SITE_DATA.photos.accueil;

  return (
    <section
      id="soins"
      className="py-12 lg:py-16 bg-[#F2EDE4] border-b border-[#DDD6C9]"
    >
      {/* Ancre #institut conservée pour les liens directs */}
      <span id="institut" className="block -mt-20 pt-20" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Barre d'onglets éditoriale : Soins en cabine / L'institut à Serris */}
        <div className="flex items-center gap-8 border-b border-[#DDD6C9] mb-8">
          <button
            type="button"
            onClick={() => setActiveTab('soins')}
            aria-pressed={activeTab === 'soins'}
            className={`pb-3 text-sm sm:text-base transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer border-b-2 -mb-px ${
              activeTab === 'soins'
                ? 'font-medium text-[#1E1D1A] border-[#2C4033]'
                : 'font-normal text-[#5F5A52] border-transparent hover:text-[#1E1D1A]'
            }`}
          >
            Les soins en cabine
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('institut')}
            aria-pressed={activeTab === 'institut'}
            className={`pb-3 text-sm sm:text-base transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer border-b-2 -mb-px ${
              activeTab === 'institut'
                ? 'font-medium text-[#1E1D1A] border-[#2C4033]'
                : 'font-normal text-[#5F5A52] border-transparent hover:text-[#1E1D1A]'
            }`}
          >
            L’accueil à Serris
          </button>
        </div>

        {activeTab === 'soins' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-[clamp(2rem,3.3vw,2.75rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A] lg:whitespace-pre-line">
                  {SITE_DATA.soins.titre}
                </h2>
                <p className="mt-3 text-base text-[#5F5A52] leading-relaxed">
                  {SITE_DATA.soins.texte}
                </p>

                <div className="mt-6 divide-y divide-[#DDD6C9] border-t border-b border-[#DDD6C9]">
                  {SITE_DATA.soins.liste.map((soin) => (
                    <a
                      key={soin.id}
                      href="#venir"
                      onClick={() => onSelectSoinForBooking(soin.titre)}
                      className="group py-4 flex items-center justify-between gap-6 transition-colors duration-150"
                    >
                      <div>
                        <h3 className="font-display text-xl font-medium text-[#1E1D1A] group-hover:text-[#2C4033] transition-colors">
                          {soin.titre}
                        </h3>
                        <p className="mt-0.5 text-sm text-[#5F5A52] leading-relaxed">
                          {soin.texte}
                        </p>
                      </div>
                      <div className="flex flex-col items-end shrink-0 text-right">
                        <span className="font-display text-xl font-medium text-[#1E1D1A] tabular-nums whitespace-nowrap">
                          {soin.prix}
                        </span>
                        <span className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-[#5F5A52] group-hover:text-[#2C4033] transition-colors whitespace-nowrap tabular-nums">
                          <span>{soin.duree}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#2C4033]">Choisir</span>
                          <ArrowRight
                            className="w-3.5 h-3.5 text-[#2C4033] transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-xs italic text-[#5F5A52] leading-relaxed">
                {SITE_DATA.soins.tarifsInfo}
              </p>
            </div>

            <div className="lg:col-span-6 flex">
              <ResilientImage
                src={photoSoin.src}
                alt={photoSoin.alt}
                legende={photoSoin.legende}
                className="w-full h-full"
                imgClassName="aspect-[4/3] lg:aspect-auto lg:h-full"
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex">
              <ResilientImage
                src={photoAccueil.src}
                alt={photoAccueil.alt}
                legende={photoAccueil.legende}
                className="w-full h-full"
                imgClassName="aspect-[4/3] lg:aspect-auto lg:h-full"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <h2 className="font-display text-[clamp(1.5rem,2.75vw,2.4rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A] whitespace-nowrap">
                {SITE_DATA.institut.titre}
              </h2>
              <p className="mt-3 text-base text-[#5F5A52] leading-relaxed max-w-[56ch]">
                {SITE_DATA.institut.texte}
              </p>

              <ul className="mt-6 divide-y divide-[#DDD6C9] border-t border-b border-[#DDD6C9]">
                {SITE_DATA.institut.points.map((point) => (
                  <li
                    key={point}
                    className="py-3.5 flex items-baseline gap-3.5 text-sm sm:text-base text-[#1E1D1A]"
                  >
                    <span aria-hidden="true" className="text-[#2C4033] shrink-0">
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
