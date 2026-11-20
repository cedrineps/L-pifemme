interface BrandMarkProps {
  className?: string;
}

export function BrandMark({className = 'w-9 h-9'}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cœur extérieur fin encadrant la marque */}
      <path
        d="M24 42.5C24 42.5 5.5 31 5.5 18.2C5.5 11.4 10.8 7 16.4 7C20 7 22.6 9 24 11.6C25.4 9 28 7 31.6 7C37.2 7 42.5 11.4 42.5 18.2C42.5 31 24 42.5 24 42.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.34"
        strokeLinejoin="round"
      />
      <path
        d="M12.2 32.2C7.9 27.4 5.5 22.6 5.5 18.2C5.5 11.4 10.8 7 16.4 7C20 7 22.6 9 24 11.6"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Ondes fluides latérales enveloppant le profil */}
      <path
        d="M23.5 14C17.2 14.5 13.8 19.8 15.2 26.8C16 30.6 18.5 33.8 21.4 36.2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeOpacity="0.58"
      />
      <path
        d="M23.8 16.2C19 16.8 16.8 21.2 18 26.8C18.8 30 20.6 32.4 22.6 34.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />

      {/* Visage féminin central au trait continu, nez fin, lèvres dessinées et port de cou élancé */}
      <path
        d="M23.5 14C27.2 14 29.8 16.3 30.2 19.6C30.4 20.9 31.3 22.3 32.6 23.6C33 24 32.7 24.6 31.8 24.8L31.1 25C31.7 25.5 31.7 26.1 31.1 26.5C31.5 27 31.3 27.7 30.5 28.1C30.2 29.5 28.9 30.6 27.1 30.9C26.1 32.8 25.9 34.8 26.2 37"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Sourcil arqué et cil serein accentuant la finesse du visage */}
      <path
        d="M27.1 19C28 18.5 29 18.6 29.7 19.1"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M27.5 20.7C28.4 21.1 29.3 21 30 20.4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: 'header' | 'hero' | 'footer';
}

export function BrandLogo({variant = 'header'}: BrandLogoProps) {
  if (variant === 'hero') {
    return (
      <div className="inline-flex items-center gap-3.5 mb-5">
        <BrandMark className="w-11 h-11 text-[#2C4033] shrink-0" />
        <div className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#1E1D1A] leading-none">
          L’<span className="text-[#2C4033]">épi</span>femme
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className="inline-flex items-center gap-3">
        <BrandMark className="w-10 h-10 text-[#2C4033] shrink-0" />
        <span className="font-display text-2xl font-semibold tracking-tight text-[#1E1D1A] leading-none">
          L’<span className="text-[#2C4033]">épi</span>femme
        </span>
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark className="w-8 h-8 text-[#2C4033] shrink-0" />
      <span className="font-display text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-[#1E1D1A] leading-none">
        L’<span className="text-[#2C4033]">épi</span>femme
      </span>
    </span>
  );
}
