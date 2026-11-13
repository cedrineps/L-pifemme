import {Star} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';

export function AvisSection() {
  return (
    <section
      id="avis"
      className="py-16 lg:py-24 bg-[#F1EFEA] border-b border-[#E3DFD7]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#1E1D1B]">
              {SITE_DATA.avis.titre}
            </h2>
            <p className="mt-4 text-base text-[#5C5852] leading-relaxed">
              {SITE_DATA.avis.intro}
            </p>
          </div>

          <a
            href="#venir"
            className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#2E4235] border border-[#2E4235] bg-[#FAF9F6] rounded-md hover:bg-[#2E4235] hover:text-[#FAF9F6] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] w-fit"
          >
            Réserver mon diagnostic gratuit
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SITE_DATA.avis.liste.map((item) => (
            <article
              key={item.id}
              className="bg-[#FAF9F6] border border-[#E3DFD7] rounded-lg p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium tabular-nums text-[#5C5852]">
                    {item.numero}.
                  </span>
                  <div
                    className="flex items-center gap-0.5 text-[#2E4235]"
                    aria-label={`Note : ${item.note} sur 5`}
                  >
                    {Array.from({length: item.note}).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <h3 className="mt-4 font-display text-xl font-medium text-[#1E1D1B] leading-snug">
                  {item.titre}
                </h3>

                <blockquote className="mt-3 text-sm sm:text-[0.95rem] text-[#5C5852] leading-relaxed">
                  {'«\u00A0'}
                  {item.temoignage}
                  {'\u00A0»'}
                </blockquote>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#E3DFD7]">
                <p className="text-sm font-semibold text-[#1E1D1B]">
                  {item.autrice}
                </p>
                <p className="mt-0.5 text-xs text-[#5C5852]">
                  {item.profil} · {item.date}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
