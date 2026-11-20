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
      <div className="relative overflow-hidden rounded-[2px] border border-[#DDD6C9] bg-[#F2EDE4] w-full h-full min-h-[260px]">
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
            className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center bg-[#F2EDE4]"
          >
            <p className="font-display italic text-xl text-[#1E1D1A]">
              {legende || "L'épifemme"}
            </p>
            <p className="mt-1 text-xs text-[#5F5A52] max-w-xs">{alt}</p>
          </div>
        )}
      </div>
      {legende && (
        <figcaption className="mt-2.5 text-xs text-[#5F5A52] italic">
          {legende}
        </figcaption>
      )}
    </figure>
  );
}
