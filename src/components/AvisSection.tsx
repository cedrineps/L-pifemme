import {Star} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';

export function AvisSection() {
  return (
    <section
      id="avis"
      className="py-16 lg:py-24 bg-[#F2EDE4] border-b border-[#DDD6C9]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2.1rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A]">
              {SITE_DATA.avis.titre}
            </h2>
            <p className="mt-4 text-base text-[#5F5A52] leading-relaxed">
              {SITE_DATA.avis.intro}
            </p>
          </div>

          <a
            href="#venir"
            className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#2C4033] border border-[#2C4033] bg-[#FAF8F4] rounded-[2px] hover:bg-[#2C4033] hover:text-[#FAF8F4] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] w-fit"
          >
            Réserver mon diagnostic gratuit
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#DDD6C9] divide-y md:divide-y-0 md:divide-x divide-[#DDD6C9]">
          {SITE_DATA.avis.liste.map((item, idx) => (
            <article
              key={item.id}
              className={`py-8 flex flex-col justify-between ${
                idx === 0
                  ? 'md:pr-8'
                  : idx === 1
                    ? 'md:px-8'
                    : 'md:pl-8'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`Note : ${item.note} sur 5`}
                  >
                    {Array.from({length: 5}).map((_, i) => {
                      const filled = i < item.note;
                      return (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            filled
                              ? 'fill-[#9E7B42] text-[#9E7B42]'
                              : 'text-[#C8BFAF]'
                          }`}
                          aria-hidden="true"
                        />
                      );
                    })}
                    <span className="ml-1.5 text-xs font-medium text-[#5F5A52] tabular-nums">
                      {item.note}/5
                    </span>
                  </div>
                  <time className="text-xs text-[#5F5A52]">{item.date}</time>
                </div>

                <h3 className="mt-4 font-display text-2xl font-normal text-[#1E1D1A] leading-snug md:whitespace-pre-line">
                  {item.titre}
                </h3>

                <blockquote className="mt-3 text-sm sm:text-[0.95rem] text-[#5F5A52] leading-relaxed">
                  {'«\u00A0'}
                  {item.temoignage}
                  {'\u00A0»'}
                </blockquote>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#DDD6C9]/70">
                <p className="text-sm font-semibold text-[#1E1D1A]">
                  {item.autrice}
                </p>
                <p className="mt-0.5 text-xs text-[#5F5A52]">{item.profil}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
