import {useState} from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  legende?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  legende,
  className = '',
  imgClassName = '',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div className="relative overflow-hidden rounded-lg border border-[#E3DFD7] bg-[#F1EFEA] w-full h-full min-h-[260px]">
        {!hasError && src ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover block ${imgClassName}`}
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F1EFEA] via-[#EAE6DE] to-[#E2DDD3]"
          >
            <svg
              aria-hidden="true"
              className="w-8 h-8 text-[#5C5852] mb-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
            >
              <path d="M12 3c2.5 4 5 6.5 5 10a5 5 0 1 1-10 0c0-3.5 2.5-6 5-10Z" />
              <path d="M12 18V9" />
            </svg>
            <p className="font-display text-xl text-[#1E1D1B]">
              {legende || "L'épifemme"}
            </p>
            <p className="mt-1 text-xs text-[#5C5852] max-w-xs">{alt}</p>
          </div>
        )}
      </div>
      {legende && (
        <figcaption className="mt-2.5 text-xs text-[#5C5852] tracking-normal">
          {legende}
        </figcaption>
      )}
    </figure>
  );
}
