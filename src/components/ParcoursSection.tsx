import {useState, type KeyboardEvent} from 'react';
import {ArrowRight} from 'lucide-react';
import {SITE_DATA, type ParcoursStep} from '@/src/data/content';

interface ParcoursSectionProps {
  onSelectMomentForBooking: (momentLabel: string) => void;
}

export function ParcoursSection({onSelectMomentForBooking}: ParcoursSectionProps) {
  const etapes = SITE_DATA.parcours.etapes;
  const [activeIndex, setActiveIndex] = useState(0);
  const current: ParcoursStep = etapes[activeIndex];

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % etapes.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + etapes.length) % etapes.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = etapes.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActiveIndex(nextIndex);
    const btn = document.getElementById(`tab-${etapes[nextIndex].id}`);
    btn?.focus();
  };

  return (
    <section id="parcours" className="py-16 lg:py-24 bg-[#F2EDE4] border-b border-[#DDD6C9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(2.1rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A] lg:whitespace-pre-line">
            {SITE_DATA.parcours.titre}
          </h2>
          <p className="mt-4 text-base text-[#5F5A52] leading-relaxed lg:whitespace-pre-line">
            {SITE_DATA.parcours.intro}
          </p>
        </div>

        {/* Interactive 5-stage editorial underline index */}
        <div className="mt-10">
          <div
            role="tablist"
            aria-label="Les cinq moments de vie de la peau"
            className="flex items-center gap-6 sm:gap-8 overflow-x-auto border-b border-[#DDD6C9] -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {etapes.map((etape, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={etape.id}
                  id={`tab-${etape.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${etape.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`relative pb-3.5 text-sm sm:text-base transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer border-b-2 -mb-px ${
                    isSelected
                      ? 'font-medium text-[#1E1D1A] border-[#2C4033]'
                      : 'font-normal text-[#5F5A52] border-transparent hover:text-[#1E1D1A]'
                  }`}
                >
                  {etape.label}
                </button>
              );
            })}
          </div>

          {/* Active life stage editorial sheet */}
          <div
            id={`panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            className="mt-8 bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] p-6 sm:p-8 lg:p-12"
          >
            <div className="pb-6 border-b border-[#DDD6C9]">
              <p className="text-xs uppercase tracking-[0.12em] text-[#5F5A52]">
                {current.label}
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-normal text-[#1E1D1A] lg:whitespace-pre-line">
                {current.titre}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 py-8">
              <div>
                <h4 className="text-xs uppercase tracking-[0.1em] font-medium text-[#5F5A52]">
                  Ce que vit votre peau
                </h4>
                <p className="mt-3 text-base leading-relaxed text-[#1E1D1A]/85">
                  {current.peau}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-[0.1em] font-medium text-[#2C4033]">
                  Notre accompagnement
                </h4>
                <p className="mt-3 text-base leading-relaxed text-[#1E1D1A]/85">
                  {current.nous}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#DDD6C9] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="font-display text-lg italic text-[#5F5A52] max-w-xl">
                {current.note}
              </p>

              <a
                href="#venir"
                onClick={() => onSelectMomentForBooking(current.label)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#2C4033] border border-[#2C4033] rounded-[2px] hover:bg-[#2C4033] hover:text-[#FAF8F4] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Réserver pour cette étape</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
