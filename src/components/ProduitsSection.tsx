import {useState} from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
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
      className="w-12 h-12 shrink-0 text-[#2E4235]"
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
      className="w-12 h-12 shrink-0 text-[#2E4235]"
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
      {/* Stylized rabbit ears silhouette */}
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
      className="py-16 lg:py-24 bg-[#F1EFEA] border-b border-[#E3DFD7]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Key guarantees */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#1E1D1B]">
              {SITE_DATA.produits.titre}
            </h2>
            <p className="mt-4 text-base text-[#5C5852] leading-relaxed max-w-[56ch]">
              {SITE_DATA.produits.intro}
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 border border-[#E3DFD7] rounded-lg bg-[#FAF9F6] divide-y sm:divide-y-0 sm:divide-x divide-[#E3DFD7]">
            {SITE_DATA.produits.garanties.map((g) => (
              <div key={g.numero} className="p-5">
                <span className="text-xs font-medium tabular-nums text-[#5C5852]">
                  {g.numero}.
                </span>
                <h3 className="mt-1 text-sm font-semibold text-[#1E1D1B]">
                  {g.titre}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#5C5852] leading-relaxed">
                  {g.texte}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Consultation-required notice + Vegan & PETA seals */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 p-5 sm:p-6 rounded-lg border border-[#E3DFD7] bg-[#FAF9F6] flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#2E4235]">
              Sur consultation uniquement
            </p>
            <p className="mt-1.5 text-sm text-[#1E1D1B] leading-relaxed">
              {SITE_DATA.produits.consultationNote}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border border-[#E3DFD7] rounded-lg bg-[#FAF9F6] divide-y sm:divide-y-0 sm:divide-x divide-[#E3DFD7]">
            {SITE_DATA.produits.engagementsEthiques.map((eng) => (
              <div key={eng.id} className="p-5 flex items-center gap-4">
                {eng.id === 'vegan' ? <VeganSealSvg /> : <PetaSealSvg />}
                <div>
                  <h3 className="text-sm font-semibold text-[#1E1D1B]">
                    {eng.titre}
                  </h3>
                  <p className="mt-1 text-xs text-[#5C5852] leading-relaxed">
                    {eng.texte}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel toolbar: Category filter + Prev/Next controls */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filtrer par catégorie de produit"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FAF9F6] border border-[#E3DFD7] rounded-md"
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
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                    active
                      ? 'bg-[#2E4235] text-[#FAF9F6]'
                      : 'text-[#5C5852] hover:text-[#1E1D1B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium tabular-nums text-[#5C5852]">
              0{safeIndex + 1} / 0{items.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Produit précédent"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md border border-[#E3DFD7] bg-[#FAF9F6] text-[#1E1D1B] hover:border-[#2E4235] hover:text-[#2E4235] transition-colors duration-150 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Produit suivant"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md border border-[#E3DFD7] bg-[#FAF9F6] text-[#1E1D1B] hover:border-[#2E4235] hover:text-[#2E4235] transition-colors duration-150 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Carousel Stage */}
        {current && (
          <div
            aria-live="polite"
            className="mt-5 bg-[#FAF9F6] border border-[#E3DFD7] rounded-lg overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[472px]">
              <div className="lg:col-span-6 p-4 sm:p-6 bg-[#F1EFEA]/50 flex items-center justify-center">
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

              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#5C5852] flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-medium text-[#2E4235]">
                      {current.categorieLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{current.contenance}</span>
                    <span aria-hidden="true">·</span>
                    <span>Vegan &amp; PETA</span>
                  </p>

                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#1E1D1B]">
                    {current.nom}
                  </h3>

                  <p className="mt-3 text-sm font-medium text-[#1E1D1B]">
                    Type de peau :{' '}
                    <span className="text-[#2E4235]">{current.typePeau}</span>
                  </p>

                  <p className="mt-4 text-base text-[#5C5852] leading-relaxed">
                    {current.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#E3DFD7] space-y-2">
                    <p className="text-sm text-[#1E1D1B] leading-relaxed">
                      {current.protocole}
                    </p>
                    <p className="text-xs text-[#5C5852]">
                      Vente uniquement à l’issue d’une consultation préalable selon les résultats de votre bilan.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href="#venir"
                    onClick={() => onSelectProduitForBooking(current.nom)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FAF9F6] bg-[#2E4235] rounded-md hover:bg-[#233329] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    <span>Réserver ma consultation préalable</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick-select carousel thumbnails showing each skin type */}
        <div
          className={`mt-4 grid gap-3 ${
            items.length === 2
              ? 'grid-cols-1 sm:grid-cols-2'
              : items.length === 3
                ? 'grid-cols-1 sm:grid-cols-3'
                : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
          }`}
        >
          {items.map((item, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left p-3.5 rounded-md border transition-colors duration-150 cursor-pointer min-h-[44px] ${
                  isSelected
                    ? 'bg-[#FAF9F6] border-[#2E4235]'
                    : 'bg-[#FAF9F6]/60 border-[#E3DFD7] hover:bg-[#FAF9F6]'
                }`}
              >
                <p className="text-xs text-[#5C5852] flex items-center gap-1.5">
                  <span className="tabular-nums">0{idx + 1}.</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{item.typePeau}</span>
                </p>
                <p className="mt-1 text-sm font-medium text-[#1E1D1B] truncate">
                  {item.nom}
                </p>
              </button>
            );
          })}
        </div>

        {/* Doctolib partnership strip */}
        <div className="mt-10 p-6 sm:p-8 rounded-lg border border-[#E3DFD7] bg-[#FAF9F6] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#2E4235]">
              Coordination médicale &amp; suivi
            </p>
            <h3 className="mt-1 font-display text-2xl font-medium text-[#1E1D1B]">
              {SITE_DATA.doctolib.titre}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#5C5852] leading-relaxed">
              {SITE_DATA.doctolib.texte}
            </p>
          </div>

          <a
            href={SITE_DATA.doctolib.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#2E4235] border border-[#2E4235] bg-transparent rounded-md hover:bg-[#2E4235] hover:text-[#FAF9F6] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] w-fit"
          >
            <span>{SITE_DATA.doctolib.ctaLabel}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
