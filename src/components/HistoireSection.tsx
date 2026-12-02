import {useState} from 'react';
import {Minus, Plus} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';
import {ResilientImage} from '@/src/components/ResilientImage';
import {SocialLinks} from '@/src/components/SocialLinks';

export function HistoireSection() {
  const {histoire} = SITE_DATA;
  const [openId, setOpenId] = useState<string | null>(
    histoire.interview[0]?.id ?? null
  );

  const toggleQuestion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="histoire"
      className="py-12 lg:py-16 bg-[#F2EDE4] border-b border-[#DDD6C9]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Colonne gauche : portrait centré de Cédrine Pigeon-Schneider et citation */}
          <div className="lg:col-span-5">
            <div className="bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] p-6 sm:p-8">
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
          </div>

          {/* Colonne droite : présentation allégée et interview en accordéon */}
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#2C4033]">
              {histoire.surtitre}
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A] lg:whitespace-pre-line">
              {histoire.titre}
            </h2>
            <p className="mt-3 text-base text-[#5F5A52] leading-relaxed">
              {histoire.intro}
            </p>

            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#5F5A52] pb-2.5">
                {histoire.interviewTitre}
              </p>

              <div className="divide-y divide-[#DDD6C9] border-t border-b border-[#DDD6C9]">
                {histoire.interview.map((item) => {
                  const isOpen = openId === item.id;
                  const panelId = `interview-panel-${item.id}`;
                  return (
                    <article key={item.id}>
                      <h3 className="m-0">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleQuestion(item.id)}
                          className="w-full py-4 text-left flex items-start justify-between gap-4 min-h-[44px] group cursor-pointer"
                        >
                          <span className="font-display text-xl font-medium text-[#1E1D1A] leading-snug group-hover:text-[#2C4033] transition-colors">
                            {item.question}
                          </span>
                          {isOpen ? (
                            <Minus
                              className="w-4 h-4 text-[#2C4033] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                          ) : (
                            <Plus
                              className="w-4 h-4 text-[#5F5A52] shrink-0 mt-1 group-hover:text-[#2C4033]"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      </h3>

                      {isOpen && (
                        <div id={panelId} className="pb-4 pr-6">
                          <p className="text-sm sm:text-base text-[#5F5A52] leading-relaxed">
                            {item.reponse}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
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
