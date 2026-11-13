import {Check} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';
import {ResilientImage} from '@/src/components/ResilientImage';

export function DiagnosticSection() {
  const photo = SITE_DATA.photos.diagnostic;

  return (
    <section id="diagnostic" className="py-16 lg:py-24 bg-[#FAF9F6] border-b border-[#E3DFD7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Photo + Free vs Optional breakdown */}
          <div className="lg:col-span-6 space-y-8">
            <ResilientImage
              src={photo.src}
              alt={photo.alt}
              legende={photo.legende}
              imgClassName="aspect-[4/3]"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#E3DFD7] rounded-lg bg-[#F1EFEA] divide-y sm:divide-y-0 sm:divide-x divide-[#E3DFD7]">
              <div className="p-6">
                <h3 className="text-sm font-semibold text-[#2E4235]">
                  {SITE_DATA.diagnostic.gratuit.titre}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {SITE_DATA.diagnostic.gratuit.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#1E1D1B]"
                    >
                      <Check
                        className="w-4 h-4 text-[#2E4235] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6">
                <h3 className="text-sm font-semibold text-[#1E1D1B]">
                  {SITE_DATA.diagnostic.payant.titre}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {SITE_DATA.diagnostic.payant.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#5C5852]"
                    >
                      <span
                        aria-hidden="true"
                        className="text-[#5C5852] leading-5 select-none"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right column: Editorial narrative + 3-step progression */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#1E1D1B]">
              {SITE_DATA.diagnostic.titre}
            </h2>
            <p className="mt-4 text-base text-[#5C5852] leading-relaxed">
              {SITE_DATA.diagnostic.texte}
            </p>

            <div className="mt-10 divide-y divide-[#E3DFD7] border-t border-b border-[#E3DFD7]">
              {SITE_DATA.diagnostic.etapes.map((etape) => (
                <div key={etape.numero} className="py-6">
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-medium tabular-nums text-[#5C5852] shrink-0">
                      {etape.numero}.
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#1E1D1B]">
                        {etape.titre}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-[#5C5852] leading-relaxed">
                        {etape.texte}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
