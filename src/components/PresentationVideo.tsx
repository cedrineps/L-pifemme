import {useRef, useState} from 'react';
import {Play} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';

export function PresentationVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleStart = () => {
    setHasStarted(true);
    const el = videoRef.current;
    if (el) {
      el.play().catch(() => {
        // Keep controls visible if browser autoplay policy prevents programmatic play
      });
    }
  };

  if (hasError) {
    return null;
  }

  const baseUrl = import.meta.env.BASE_URL;

  return (
    <div className="mb-10 lg:mb-14">
      <div className="relative overflow-hidden rounded-[2px] border border-[#DDD6C9] bg-[#1E1D1A] aspect-video max-h-[480px] w-full">
        <video
          ref={videoRef}
          src={`${baseUrl}videos/epifemme-presentation.mp4?v=9`}
          poster={SITE_DATA.photos.accueil.src}
          controls={hasStarted}
          playsInline
          preload="metadata"
          onPlay={() => setHasStarted(true)}
          onError={() => setHasError(true)}
          aria-label="Vidéo de présentation de l'institut L'épifemme à Serris"
          className="w-full h-full object-cover block"
        >
          <track
            kind="captions"
            src={`${baseUrl}videos/epifemme-presentation.vtt`}
            srcLang="fr"
            label="Français"
            default
          />
        </video>

        {!hasStarted && (
          <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8 bg-gradient-to-t from-black/75 via-black/25 to-transparent">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <p className="text-xs tracking-wide text-[#FAF8F4]/85">
                  L’institut à Serris
                </p>
                <p className="mt-1 font-display text-2xl sm:text-3xl font-normal text-[#FAF8F4]">
                  Découvrir L’épifemme en images
                </p>
              </div>

              <button
                type="button"
                onClick={handleStart}
                aria-label="Lire la vidéo de présentation de L'épifemme"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-medium text-[#1E1D1A] bg-[#FAF8F4] rounded-[2px] hover:bg-[#F2EDE4] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] w-fit cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Lire la présentation</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
