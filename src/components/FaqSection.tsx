import {useState} from 'react';
import {Minus, Plus} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    SITE_DATA.faq.items[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 lg:py-24 bg-[#FAF8F4] border-b border-[#DDD6C9]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Intro */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2.1rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A]">
              {SITE_DATA.faq.titre}
            </h2>
            <p className="mt-4 text-base text-[#5F5A52] leading-relaxed max-w-[44ch]">
              {SITE_DATA.faq.intro}
            </p>
            <div className="mt-7">
              <a
                href="#venir"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#2C4033] border border-[#2C4033] rounded-[2px] hover:bg-[#2C4033] hover:text-[#FAF8F4] transition-colors duration-150 whitespace-nowrap min-h-[44px]"
              >
                Poser une question lors du diagnostic
              </a>
            </div>
          </div>

          {/* Right column: Editorial Q&A accordion */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#DDD6C9] border-t border-b border-[#DDD6C9]">
              {SITE_DATA.faq.items.map((item) => {
                const isOpen = openId === item.id;
                const buttonId = `faq-btn-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div key={item.id}>
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="w-full py-5 text-left flex items-start justify-between gap-4 min-h-[44px] group cursor-pointer"
                      >
                        <span className="font-display text-xl sm:text-[1.35rem] font-medium text-[#1E1D1A] group-hover:text-[#2C4033] transition-colors duration-150 lg:whitespace-pre-line">
                          {item.question}
                        </span>
                        {isOpen ? (
                          <Minus
                            className="w-4 h-4 text-[#2C4033] shrink-0 mt-1.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Plus
                            className="w-4 h-4 text-[#5F5A52] shrink-0 mt-1.5 group-hover:text-[#2C4033]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-6 pr-6"
                      >
                        <p className="text-sm sm:text-base text-[#5F5A52] leading-relaxed">
                          {item.reponse}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
