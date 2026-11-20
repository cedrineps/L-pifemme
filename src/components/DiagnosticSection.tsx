import {Check} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';
import {ResilientImage} from '@/src/components/ResilientImage';

export function DiagnosticSection() {
  const photo = SITE_DATA.photos.diagnostic;

  return (
    <section id="diagnostic" className="py-16 lg:py-24 bg-[#FAF8F4] border-b border-[#DDD6C9]">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-b border-[#DDD6C9] divide-y sm:divide-y-0 sm:divide-x divide-[#DDD6C9]">
              <div className="py-6 sm:pr-6">
                <h3 className="text-xs uppercase tracking-[0.1em] font-medium text-[#2C4033]">
                  {SITE_DATA.diagnostic.gratuit.titre}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {SITE_DATA.diagnostic.gratuit.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#1E1D1A]"
                    >
                      <Check
                        className="w-4 h-4 text-[#2C4033] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="py-6 sm:pl-6">
                <h3 className="text-xs uppercase tracking-[0.1em] font-medium text-[#1E1D1A]">
                  {SITE_DATA.diagnostic.payant.titre}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {SITE_DATA.diagnostic.payant.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#5F5A52]"
                    >
                      <span
                        aria-hidden="true"
                        className="text-[#5F5A52] leading-5 select-none"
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

          {/* Right column: Editorial narrative */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.1rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A] lg:whitespace-pre-line">
              {SITE_DATA.diagnostic.titre}
            </h2>
            <p className="mt-4 text-base text-[#5F5A52] leading-relaxed lg:whitespace-pre-line">
              {SITE_DATA.diagnostic.texte}
            </p>

            <div className="mt-10 divide-y divide-[#DDD6C9] border-t border-b border-[#DDD6C9]">
              {SITE_DATA.diagnostic.etapes.map((etape) => (
                <div key={etape.numero} className="py-6">
                  <h3 className="font-display text-xl font-medium text-[#1E1D1A]">
                    {etape.titre}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#5F5A52] leading-relaxed">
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
