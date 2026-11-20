import {SITE_DATA} from '@/src/data/content';
import {ResilientImage} from '@/src/components/ResilientImage';

export function InstitutSection() {
  const photo = SITE_DATA.photos.accueil;

  return (
    <section id="institut" className="py-16 lg:py-24 bg-[#F2EDE4] border-b border-[#DDD6C9]">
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
            <h2 className="font-display text-[clamp(2.1rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A]">
              {SITE_DATA.institut.titre}
            </h2>
            <p className="mt-4 text-base text-[#5F5A52] leading-relaxed max-w-[56ch] lg:whitespace-pre-line">
              {SITE_DATA.institut.texte}
            </p>

            <ul className="mt-8 divide-y divide-[#DDD6C9] border-t border-b border-[#DDD6C9]">
              {SITE_DATA.institut.points.map((point) => (
                <li
                  key={point}
                  className="py-4 flex items-baseline gap-3.5 text-sm sm:text-base text-[#1E1D1A]"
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
      </div>
    </section>
  );
}
