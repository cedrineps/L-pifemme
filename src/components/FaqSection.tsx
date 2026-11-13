import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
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
      className="py-16 lg:py-24 bg-[#F1EFEA] border-b border-[#E3DFD7]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Intro */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#1E1D1B]">
              {SITE_DATA.faq.titre}
            </h2>
            <p className="mt-4 text-base text-[#5C5852] leading-relaxed max-w-[44ch]">
              {SITE_DATA.faq.intro}
            </p>
            <div className="mt-7">
              <a
                href="#venir"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#2E4235] border border-[#2E4235] bg-transparent rounded-md hover:bg-[#2E4235] hover:text-[#FAF9F6] transition-colors duration-150 whitespace-nowrap min-h-[44px]"
              >
                Poser une question lors du diagnostic
              </a>
            </div>
          </div>

          {/* Right column: Accessible FAQ accordion */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E3DFD7] border-t border-b border-[#E3DFD7]">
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
                        <span className="flex items-baseline gap-4">
                          <span className="text-xs font-medium tabular-nums text-[#5C5852] shrink-0">
                            {item.numero}.
                          </span>
                          <span className="text-base sm:text-lg font-medium text-[#1E1D1B] group-hover:text-[#2E4235] transition-colors duration-150">
                            {item.question}
                          </span>
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#5C5852] shrink-0 mt-0.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#2E4235]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-6 pl-8 sm:pl-9 pr-4"
                      >
                        <p className="text-sm sm:text-base text-[#5C5852] leading-relaxed">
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
