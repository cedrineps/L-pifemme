import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';
import {BrandLogo} from '@/src/components/BrandLogo';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E3DFD7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark + wordmark */}
        <a
          href="#haut"
          aria-label={`${SITE_DATA.site.nom} — Retour en haut`}
          className="whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity duration-150"
        >
          <BrandLogo variant="header" />
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#5C5852]"
        >
          {SITE_DATA.nav.map((item) => (
            <a
              key={item.ancre}
              href={`#${item.ancre}`}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#1E1D1B] hover:border-[#2E4235] transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`#${SITE_DATA.navCta.ancre}`}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FAF9F6] bg-[#2E4235] rounded-md hover:bg-[#233329] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {SITE_DATA.navCta.label}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#1E1D1B] rounded-md border border-[#E3DFD7] bg-[#FAF9F6] hover:bg-[#F1EFEA] transition-colors duration-150"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="menu-mobile"
          className="lg:hidden border-t border-[#E3DFD7] bg-[#FAF9F6] px-4 py-4"
        >
          <nav
            aria-label="Navigation mobile"
            className="flex flex-col divide-y divide-[#E3DFD7]"
          >
            {SITE_DATA.nav.map((item) => (
              <a
                key={item.ancre}
                href={`#${item.ancre}`}
                onClick={handleLinkClick}
                className="py-3 text-base font-medium text-[#1E1D1B] hover:text-[#2E4235] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href={`#${SITE_DATA.navCta.ancre}`}
                onClick={handleLinkClick}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#FAF9F6] bg-[#2E4235] rounded-md hover:bg-[#233329] transition-colors"
              >
                {SITE_DATA.navCta.label}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
