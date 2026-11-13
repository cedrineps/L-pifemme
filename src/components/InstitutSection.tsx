import {SITE_DATA} from '@/src/data/content';
import {ResilientImage} from '@/src/components/ResilientImage';

export function InstitutSection() {
  const photo = SITE_DATA.photos.accueil;

  return (
    <section id="institut" className="py-16 lg:py-24 bg-[#F1EFEA] border-b border-[#E3DFD7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Reception photo */}
          <div className="lg:col-span-6 flex">
            <ResilientImage
              src={photo.src}
              alt={photo.alt}
              legende={photo.legende}
              className="w-full h-full"
              imgClassName="aspect-[4/3] lg:aspect-auto lg:h-full"
            />
          </div>

          {/* Editorial copy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#1E1D1B]">
              {SITE_DATA.institut.titre}
            </h2>
            <p className="mt-4 text-base text-[#5C5852] leading-relaxed max-w-[52ch]">
              {SITE_DATA.institut.texte}
            </p>

            <ul className="mt-8 divide-y divide-[#E3DFD7] border-t border-b border-[#E3DFD7]">
              {SITE_DATA.institut.points.map((point, index) => (
                <li
                  key={point}
                  className="py-4 flex items-baseline gap-4 text-sm sm:text-base text-[#1E1D1B]"
                >
                  <span className="text-xs font-medium tabular-nums text-[#5C5852] shrink-0">
                    0{index + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
