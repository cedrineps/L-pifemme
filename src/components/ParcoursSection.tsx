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
    <section id="parcours" className="py-16 lg:py-24 bg-[#F1EFEA] border-b border-[#E3DFD7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#1E1D1B]">
            {SITE_DATA.parcours.titre}
          </h2>
          <p className="mt-4 text-base text-[#5C5852] leading-relaxed">
            {SITE_DATA.parcours.intro}
          </p>
        </div>

        {/* Interactive 5-stage selector */}
        <div className="mt-10">
          <div
            role="tablist"
            aria-label="Les cinq moments de vie de la peau"
            className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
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
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
                    isSelected
                      ? 'bg-[#2E4235] text-[#FAF9F6] border-[#2E4235]'
                      : 'bg-[#FAF9F6] text-[#1E1D1B] border-[#E3DFD7] hover:border-[#5C5852]'
                  }`}
                >
                  <span
                    className={`tabular-nums text-xs ${
                      isSelected ? 'text-[#FAF9F6]/80' : 'text-[#5C5852]'
                    }`}
                  >
                    {etape.numero}.
                  </span>
                  <span>{etape.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active life stage editorial panel */}
          <div
            id={`panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            className="mt-6 bg-[#FAF9F6] border border-[#E3DFD7] rounded-lg p-6 sm:p-8 lg:p-10"
          >
            <div className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-2 pb-6 border-b border-[#E3DFD7]">
              <div>
                <p className="text-xs font-medium text-[#5C5852] tabular-nums">
                  {current.numero} · {current.label}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#1E1D1B]">
                  {current.titre}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 py-8">
              <div>
                <h4 className="text-sm font-semibold text-[#1E1D1B]">
                  Ce que vit votre peau
                </h4>
                <p className="mt-2.5 text-base leading-relaxed text-[#5C5852]">
                  {current.peau}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#1E1D1B]">
                  Notre accompagnement
                </h4>
                <p className="mt-2.5 text-base leading-relaxed text-[#5C5852]">
                  {current.nous}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E3DFD7] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-sm italic text-[#5C5852] max-w-xl">
                {current.note}
              </p>

              <a
                href="#venir"
                onClick={() => onSelectMomentForBooking(current.label)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#2E4235] border border-[#2E4235] rounded-md hover:bg-[#2E4235] hover:text-[#FAF9F6] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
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
