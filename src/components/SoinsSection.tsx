import {ArrowRight} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';
import {ResilientImage} from '@/src/components/ResilientImage';

interface SoinsSectionProps {
  onSelectSoinForBooking: (soinTitre: string) => void;
}

export function SoinsSection({onSelectSoinForBooking}: SoinsSectionProps) {
  const photo = SITE_DATA.photos.soin;

  return (
    <section id="soins" className="py-16 lg:py-24 bg-[#FAF8F4] border-b border-[#DDD6C9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left column: Heading + printed treatment menu */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-[clamp(2.1rem,3.4vw,2.85rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A] lg:whitespace-pre-line">
                {SITE_DATA.soins.titre}
              </h2>
              <p className="mt-4 text-base text-[#5F5A52] leading-relaxed lg:whitespace-pre-line">
                {SITE_DATA.soins.texte}
              </p>

              <div className="mt-8 divide-y divide-[#DDD6C9] border-t border-b border-[#DDD6C9]">
                {SITE_DATA.soins.liste.map((soin) => (
                  <a
                    key={soin.id}
                    href="#venir"
                    onClick={() => onSelectSoinForBooking(soin.titre)}
                    className="group py-5 flex items-start justify-between gap-6 transition-colors duration-150"
                  >
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#1E1D1A] group-hover:text-[#2C4033] transition-colors">
                        {soin.titre}
                      </h3>
                      <p className="mt-1 text-sm text-[#5F5A52] leading-relaxed">
                        {soin.texte}
                      </p>
                    </div>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#2C4033] whitespace-nowrap shrink-0">
                      <span>Choisir</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <p className="mt-6 text-xs italic text-[#5F5A52] leading-relaxed">
              {SITE_DATA.soins.tarifsInfo}
            </p>
          </div>

          {/* Right column: Treatment cabin photo */}
          <div className="lg:col-span-6 flex">
            <ResilientImage
              src={photo.src}
              alt={photo.alt}
              legende={photo.legende}
              className="w-full h-full"
              imgClassName="aspect-[4/3] lg:aspect-auto lg:h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
