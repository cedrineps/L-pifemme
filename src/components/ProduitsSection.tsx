import {useState} from 'react';
import {ArrowRight, ChevronLeft, ChevronRight} from 'lucide-react';
import {SITE_DATA, type ProduitItem} from '@/src/data/content';
import {ResilientImage} from '@/src/components/ResilientImage';

interface ProduitsSectionProps {
  onSelectProduitForBooking: (produitNom: string) => void;
}

type FilterType = 'tous' | 'huile' | 'creme' | 'complement';

function VeganSealSvg() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-10 h-10 shrink-0 text-[#2C4033]"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="1.5" />
      <circle
        cx="32"
        cy="32"
        r="24.5"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="2 2"
      />
      <path
        d="M23 37c0-9 7-15 17-16-1 10-7 17-17 16Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M23 37c4-4 8-8 14-12"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <text
        x="32"
        y="49"
        textAnchor="middle"
        fill="currentColor"
        fontSize="7.5"
        fontWeight="600"
        letterSpacing="0.8"
      >
        VEGAN
      </text>
    </svg>
  );
}

function PetaSealSvg() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-10 h-10 shrink-0 text-[#2C4033]"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="1.5" />
      <circle
        cx="32"
        cy="32"
        r="24.5"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="2 2"
      />
      <path
        d="M28 28c-1.5-5.5-.5-11 2-12.5 2 2 2.5 7 1.5 11.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M33 27c1-5 3.5-9.5 6-10 1 2.5 0 7.5-2.5 11"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25 32.5c0-3 3.5-5 7.5-5s7.5 2 7.5 5c0 2.5-2.5 4-7.5 4s-7.5-1.5-7.5-4Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <text
        x="32"
        y="49"
        textAnchor="middle"
        fill="currentColor"
        fontSize="7.5"
        fontWeight="600"
        letterSpacing="0.8"
      >
        PETA
      </text>
    </svg>
  );
}

export function ProduitsSection({
  onSelectProduitForBooking,
}: ProduitsSectionProps) {
  const [filter, setFilter] = useState<FilterType>('tous');
  const [activeIndex, setActiveIndex] = useState(0);

  const items: ProduitItem[] = SITE_DATA.produits.liste.filter((p) =>
    filter === 'tous' ? true : p.categorie === filter
  );

  const safeIndex = activeIndex < items.length ? activeIndex : 0;
  const current = items[safeIndex];

  const handleFilterChange = (nextFilter: FilterType) => {
    setFilter(nextFilter);
    setActiveIndex(0);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      id="produits"
      className="py-12 lg:py-16 bg-[#FAF8F4] border-b border-[#DDD6C9]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête allégé + labels éthiques sur une seule ligne claire */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A]">
              {SITE_DATA.produits.titre}
            </h2>
            <p className="mt-3 text-base text-[#5F5A52] leading-relaxed">
              {SITE_DATA.produits.intro}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-2.5">
              <VeganSealSvg />
              <PetaSealSvg />
            </div>
            <div className="text-xs text-[#5F5A52] leading-snug max-w-[24ch]">
              <p className="font-medium text-[#1E1D1A]">
                Vegan &amp; sans tests sur les animaux
              </p>
              <p>Délivrés sur consultation uniquement</p>
            </div>
          </div>
        </div>

        {/* Onglets de filtre + navigation du carrousel */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD6C9] pb-3">
          <div
            role="group"
            aria-label="Filtrer par catégorie de produit"
            className="flex flex-wrap items-center gap-6"
          >
            {(
              [
                {id: 'tous', label: 'Tous (7)'},
                {id: 'huile', label: 'Huiles (2)'},
                {id: 'creme', label: 'Crèmes (3)'},
                {id: 'complement', label: 'Compléments (2)'},
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  aria-pressed={active}
                  className={`py-2 text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] border-b-2 -mb-[13px] ${
                    active
                      ? 'font-medium text-[#1E1D1A] border-[#2C4033]'
                      : 'font-normal text-[#5F5A52] border-transparent hover:text-[#1E1D1A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium tabular-nums text-[#5F5A52]">
              {safeIndex + 1} / {items.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Produit précédent"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[2px] border border-[#DDD6C9] bg-[#F2EDE4]/60 text-[#1E1D1A] hover:border-[#2C4033] hover:text-[#2C4033] transition-colors duration-150 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Produit suivant"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[2px] border border-[#DDD6C9] bg-[#F2EDE4]/60 text-[#1E1D1A] hover:border-[#2C4033] hover:text-[#2C4033] transition-colors duration-150 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Fiche produit active */}
        {current && (
          <div
            aria-live="polite"
            className="mt-6 bg-[#F2EDE4]/70 border border-[#DDD6C9] rounded-[2px] overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[390px]">
              <div className="lg:col-span-5 p-4 sm:p-6 bg-[#F2EDE4] flex items-center justify-center">
                <div className="w-full aspect-[4/3]">
                  <ResilientImage
                    key={current.id}
                    src={current.image}
                    alt={current.alt}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#5F5A52] flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-medium text-[#2C4033]">
                      {current.categorieLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{current.contenance}</span>
                    <span aria-hidden="true">·</span>
                    <span>{current.typePeau}</span>
                  </p>

                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-normal text-[#1E1D1A]">
                    {current.nom}
                  </h3>

                  <p className="mt-3 text-base text-[#5F5A52] leading-relaxed">
                    {current.description}
                  </p>

                  <p className="mt-4 pt-4 border-t border-[#DDD6C9] text-sm text-[#1E1D1A] leading-relaxed">
                    {current.protocole}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href="#venir"
                    onClick={() => onSelectProduitForBooking(current.nom)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FAF8F4] bg-[#2C4033] rounded-[2px] hover:bg-[#213127] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    <span>Réserver ma consultation préalable</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
