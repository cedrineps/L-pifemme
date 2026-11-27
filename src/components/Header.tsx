import {useState} from 'react';
import {Menu, Phone, X} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';
import {BrandLogo} from '@/src/components/BrandLogo';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#DDD6C9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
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
          className="hidden lg:flex items-center gap-2.5 xl:gap-4 text-[13px] xl:text-sm font-normal text-[#5F5A52]"
        >
          {SITE_DATA.nav.map((item) => (
            <a
              key={item.ancre}
              href={`#${item.ancre}`}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#1E1D1A] hover:border-[#2C4033] transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Direct phone CTA + primary booking CTA + mobile menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={SITE_DATA.site.contact.telephoneHref}
            aria-label={`Appeler l'institut au ${SITE_DATA.site.contact.telephone}`}
            className="inline-flex items-center justify-center gap-2 px-3 sm:px-3.5 py-2.5 text-sm font-medium text-[#2C4033] border border-[#2C4033]/35 bg-[#FAF8F4] rounded-[2px] hover:border-[#2C4033] hover:bg-[#F2EDE4] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">Appeler</span>
            <span className="hidden sm:inline lg:hidden xl:inline">
              {SITE_DATA.site.contact.telephone}
            </span>
            <span className="hidden lg:inline xl:hidden">Appeler</span>
          </a>

          <a
            href={`#${SITE_DATA.navCta.ancre}`}
            className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#2C4033] rounded-[2px] hover:bg-[#213127] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
          >
            {SITE_DATA.navCta.label}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#1E1D1A] rounded-[2px] border border-[#DDD6C9] bg-[#FAF8F4] hover:bg-[#F2EDE4] transition-colors duration-150"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="menu-mobile"
          className="lg:hidden border-t border-[#DDD6C9] bg-[#FAF8F4] px-4 py-4"
        >
          <nav
            aria-label="Navigation mobile"
            className="flex flex-col divide-y divide-[#DDD6C9]"
          >
            {SITE_DATA.nav.map((item) => (
              <a
                key={item.ancre}
                href={`#${item.ancre}`}
                onClick={handleLinkClick}
                className="py-3 text-base font-normal text-[#1E1D1A] hover:text-[#2C4033] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-2.5">
              <a
                href={SITE_DATA.site.contact.telephoneHref}
                onClick={handleLinkClick}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#2C4033] border border-[#2C4033] bg-[#FAF8F4] rounded-[2px] hover:bg-[#F2EDE4] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Appeler · {SITE_DATA.site.contact.telephone}</span>
              </a>
              <a
                href={`#${SITE_DATA.navCta.ancre}`}
                onClick={handleLinkClick}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#FAF8F4] bg-[#2C4033] rounded-[2px] hover:bg-[#213127] transition-colors"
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
