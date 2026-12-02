import {SITE_DATA, type SocialItem} from '@/src/data/content';

interface SocialLinksProps {
  variant?: 'footer' | 'editorial';
  className?: string;
}

function InstagramIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function SocialGlyph({id}: {id: SocialItem['id']}) {
  if (id === 'instagram') {
    return <InstagramIcon className="w-4 h-4 text-[#2C4033] shrink-0" />;
  }
  return <FacebookIcon className="w-4 h-4 text-[#2C4033] shrink-0" />;
}

export function SocialLinks({
  variant = 'footer',
  className = '',
}: SocialLinksProps) {
  const reseaux = SITE_DATA.site.reseaux;

  if (variant === 'editorial') {
    return (
      <div className={`flex flex-wrap items-center gap-3 ${className}`}>
        <span className="text-xs uppercase tracking-[0.1em] font-medium text-[#5F5A52]">
          Suivre l’institut
        </span>
        <div className="flex flex-wrap items-center gap-2.5">
          {reseaux.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Suivre ${SITE_DATA.site.nom} sur ${item.nom} (${item.identifiant})`}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#1E1D1A] bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] hover:border-[#2C4033] hover:text-[#2C4033] transition-colors duration-150 whitespace-nowrap min-h-[44px]"
            >
              <SocialGlyph id={item.id} />
              <span>{item.nom}</span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {reseaux.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Suivre ${SITE_DATA.site.nom} sur ${item.nom} (${item.identifiant})`}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#1E1D1A] bg-[#F2EDE4]/70 border border-[#DDD6C9] rounded-[2px] hover:border-[#2C4033] hover:text-[#2C4033] transition-colors duration-150 whitespace-nowrap min-h-[42px]"
        >
          <SocialGlyph id={item.id} />
          <span>{item.nom}</span>
          <span className="text-xs font-normal text-[#5F5A52] hidden sm:inline">
            · {item.identifiant}
          </span>
        </a>
      ))}
    </div>
  );
}
