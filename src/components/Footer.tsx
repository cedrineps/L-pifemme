import {SITE_DATA} from '@/src/data/content';
import {BrandLogo} from '@/src/components/BrandLogo';
import {SocialLinks} from '@/src/components/SocialLinks';

export function Footer() {
  const footerLinks = [
    {label: 'Votre parcours', ancre: 'parcours'},
    {label: 'Diagnostic gratuit', ancre: 'diagnostic'},
    {label: "L'institut", ancre: 'institut'},
    {label: 'Les soins', ancre: 'soins'},
    {label: 'Produits', ancre: 'produits'},
    {label: 'Questions fréquentes', ancre: 'faq'},
    {label: 'Avis', ancre: 'avis'},
    {label: 'Histoire', ancre: 'histoire'},
    {label: 'Newsletter', ancre: 'newsletter'},
    {label: 'Nous trouver', ancre: 'venir'},
  ];

  return (
    <footer className="bg-[#FAF8F4] py-10 lg:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#DDD6C9]">
          <div className="md:col-span-5">
            <a
              href="#haut"
              aria-label={`${SITE_DATA.site.nom} — Retour en haut`}
              className="inline-block hover:opacity-85 transition-opacity"
            >
              <BrandLogo variant="footer" />
            </a>
            <p className="mt-3 text-sm text-[#5F5A52] max-w-sm">
              {SITE_DATA.site.signature}
            </p>
            <SocialLinks variant="footer" className="mt-5" />
          </div>

          <div className="md:col-span-4 space-y-1.5 text-sm text-[#5F5A52]">
            <p className="font-medium text-[#1E1D1A]">
              {SITE_DATA.site.adresse.rue},{' '}
              <span className="tabular-nums">
                {SITE_DATA.site.adresse.codePostal}
              </span>{' '}
              {SITE_DATA.site.adresse.ville}
            </p>
            <p className="tabular-nums">{SITE_DATA.site.contact.horaires}</p>
            <p className="tabular-nums">
              <a
                href={SITE_DATA.site.contact.telephoneHref}
                className="hover:text-[#1E1D1A] transition-colors"
              >
                {SITE_DATA.site.contact.telephone}
              </a>
              <span aria-hidden="true"> · </span>
              <a
                href={`mailto:${SITE_DATA.site.contact.email}`}
                className="hover:text-[#1E1D1A] transition-colors"
              >
                {SITE_DATA.site.contact.email}
              </a>
            </p>
          </div>

          <nav
            aria-label="Navigation pied de page"
            className="md:col-span-3 flex flex-col gap-2 text-sm text-[#5F5A52]"
          >
            {footerLinks.map((item) => (
              <a
                key={item.ancre}
                href={`#${item.ancre}`}
                className="hover:text-[#1E1D1A] transition-colors w-fit"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col gap-3 text-xs text-[#5F5A52]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p>{SITE_DATA.footer.mentions}</p>
            <p className="tabular-nums">
              © {new Date().getFullYear()} {SITE_DATA.site.nom}
            </p>
          </div>
          <p className="text-[#5F5A52] italic">
            {SITE_DATA.footer.exerciceScolaire}
          </p>
        </div>
      </div>
    </footer>
  );
}
