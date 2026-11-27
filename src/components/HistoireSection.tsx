import {SITE_DATA} from '@/src/data/content';
import {ResilientImage} from '@/src/components/ResilientImage';
import {SocialLinks} from '@/src/components/SocialLinks';

export function HistoireSection() {
  const {histoire} = SITE_DATA;

  return (
    <section
      id="histoire"
      className="py-16 lg:py-24 bg-[#FAF8F4] border-b border-[#DDD6C9]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Colonne gauche : portrait de la créatrice, citation et engagements */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#F2EDE4] border border-[#DDD6C9] rounded-[2px] p-6 sm:p-8">
              <div className="text-center">
                <p className="text-xs sm:text-sm uppercase tracking-[0.12em] font-medium text-[#2C4033]">
                  {histoire.fondatrice.role}
                </p>
                <p className="mt-2 font-display text-3xl sm:text-[2.1rem] font-normal text-[#1E1D1A] leading-tight">
                  {histoire.fondatrice.institut}
                </p>
              </div>

              <div className="mt-6 flex justify-center">
                <ResilientImage
                  src={histoire.fondatrice.photo}
                  alt={histoire.fondatrice.alt}
                  priority
                  className="w-[213px]"
                  imgClassName="aspect-[158/193] object-cover object-top"
                />
              </div>

              <p className="mt-4 font-display text-xl sm:text-2xl font-medium text-[#1E1D1A] text-center">
                {histoire.fondatrice.nom}
              </p>

              <blockquote className="mt-5 pt-5 border-t border-[#DDD6C9] font-display italic text-lg text-[#5F5A52] leading-relaxed text-center">
                {'«\u00A0'}
                {histoire.fondatrice.citation}
                {'\u00A0»'}
              </blockquote>
            </div>

            <div className="divide-y divide-[#DDD6C9] border-t border-b border-[#DDD6C9]">
              {histoire.piliers.map((pilier) => (
                <div key={pilier.titre} className="py-4">
                  <h3 className="font-display text-xl font-medium text-[#1E1D1A]">
                    {pilier.titre}
                  </h3>
                  <p className="mt-1 text-sm text-[#5F5A52] leading-relaxed">
                    {pilier.texte}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Colonne droite : histoire de la marque et interview de la créatrice */}
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#2C4033]">
              {histoire.surtitre}
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.1rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A] lg:whitespace-pre-line">
              {histoire.titre}
            </h2>
            <p className="mt-4 text-base text-[#5F5A52] leading-relaxed">
              {histoire.intro}
            </p>

            <div className="mt-10">
              <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#5F5A52] pb-3">
                {histoire.interviewTitre}
              </p>

              <div className="divide-y divide-[#DDD6C9] border-t border-b border-[#DDD6C9]">
                {histoire.interview.map((item) => (
                  <article key={item.id} className="py-6">
                    <h3 className="font-display text-xl sm:text-2xl font-medium text-[#1E1D1A] leading-snug">
                      {item.question}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#5F5A52] leading-relaxed">
                      {item.reponse}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
              <a
                href="#venir"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#FAF8F4] bg-[#2C4033] rounded-[2px] hover:bg-[#213127] transition-colors duration-150 whitespace-nowrap min-h-[44px]"
              >
                Venir découvrir l’institut à Serris
              </a>

              <SocialLinks variant="editorial" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
