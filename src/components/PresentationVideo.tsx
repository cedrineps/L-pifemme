import {useEffect, useRef, useState} from 'react';
import {Pause, Play, RotateCcw, Volume2, VolumeX} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';

interface PresentationVideoProps {
  className?: string;
  fullBleed?: boolean;
}

export function PresentationVideo({
  className = '',
  fullBleed = false,
}: PresentationVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasStartedAutoplayRef = useRef(false);
  const userPausedRef = useRef(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [showEndChoices, setShowEndChoices] = useState(false);
  const [hasError, setHasError] = useState(false);

  const tryInitialAutoplay = () => {
    const el = videoRef.current;
    if (
      !el ||
      hasStartedAutoplayRef.current ||
      userPausedRef.current ||
      el.ended
    ) {
      return;
    }

    el.loop = false;
    el.defaultMuted = true;
    el.muted = true;

    if (el.textTracks && el.textTracks[0]) {
      el.textTracks[0].mode = 'showing';
    }

    el.play()
      .then(() => {
        hasStartedAutoplayRef.current = true;
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  };

  useEffect(() => {
    tryInitialAutoplay();
  }, []);

  const handleReplay = () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    setHasEnded(false);
    setShowEndChoices(false);
    el.play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;

    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;

    if (el.paused) {
      userPausedRef.current = false;
      if (el.ended || hasEnded) {
        handleReplay();
        return;
      }
      setShowEndChoices(false);
      el.play()
        .then(() => {
          hasStartedAutoplayRef.current = true;
          setIsPlaying(true);
        })
        .catch(() => {});
    } else {
      userPausedRef.current = true;
      el.pause();
      setIsPlaying(false);
    }
  };

  if (hasError) {
    return null;
  }

  const frameClass = fullBleed
    ? 'relative w-full overflow-hidden bg-[#CFC4B4]'
    : 'relative overflow-hidden rounded-[2px] border border-[#DDD6C9] bg-[#CFC4B4]';

  const stageClass = fullBleed
    ? 'relative w-full h-[calc(100svh-4rem)] min-h-[460px] bg-[#CFC4B4]'
    : 'relative aspect-video w-full bg-[#CFC4B4]';

  return (
    <figure className={`flex flex-col ${className}`}>
      <div className={frameClass}>
        <div className={stageClass}>
          <video
            ref={videoRef}
            src="/videos/epifemme-presentation.mp4?v=16"
            poster={SITE_DATA.photos.devanture.src}
            autoPlay
            loop={false}
            muted={isMuted}
            playsInline
            preload="auto"
            onClick={togglePlay}
            onCanPlay={tryInitialAutoplay}
            onPlay={() => {
              hasStartedAutoplayRef.current = true;
              setIsPlaying(true);
              setHasEnded(false);
              setShowEndChoices(false);
            }}
            onPause={() => setIsPlaying(false)}
            onEnded={() => {
              setIsPlaying(false);
              setHasEnded(true);
              setShowEndChoices(true);
            }}
            onError={() => setHasError(true)}
            aria-label="Vidéo de présentation de l'institut L'épifemme à Serris"
            className={`w-full h-full block cursor-pointer ${
              fullBleed ? 'object-cover object-center' : 'object-contain'
            }`}
          >
            <track
              kind="captions"
              src="/videos/epifemme-presentation.vtt"
              srcLang="fr"
              label="Français"
              default
            />
          </video>

          {/* Contrôles discrets en coin, sans timeline */}
          <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-pressed={!isMuted}
              aria-label={
                isMuted
                  ? 'Activer le son de la vidéo'
                  : 'Couper le son de la vidéo'
              }
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#1E1D1A] bg-[#FAF8F4]/90 backdrop-blur-sm hover:bg-[#FAF8F4] hover:border-[#2C4033] hover:text-[#2C4033] border border-[#DDD6C9] rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4 text-[#2C4033]" aria-hidden="true" />
                  <span>Activer le son</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-[#2C4033]" aria-hidden="true" />
                  <span>Couper le son</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={hasEnded && !isPlaying ? handleReplay : togglePlay}
              aria-label={
                hasEnded && !isPlaying
                  ? 'Rejouer la vidéo'
                  : isPlaying
                    ? 'Mettre la vidéo en pause'
                    : 'Lire la vidéo'
              }
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] px-2.5 text-[#1E1D1A] bg-[#FAF8F4]/90 backdrop-blur-sm hover:bg-[#FAF8F4] hover:border-[#2C4033] hover:text-[#2C4033] border border-[#DDD6C9] rounded-[2px] transition-colors duration-150 shrink-0 cursor-pointer"
            >
              {hasEnded && !isPlaying ? (
                <RotateCcw className="w-4 h-4 text-[#2C4033]" aria-hidden="true" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              )}
            </button>
          </div>

          {showEndChoices && !isPlaying && (
            <div className="absolute inset-0 z-20 bg-[#3A352F]/70 flex flex-col items-center justify-center gap-3 px-4 text-center">
              <p className="text-xs uppercase tracking-[0.12em] text-[#FAF8F4]/85">
                Présentation terminée
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#1E1D1A] bg-[#FAF8F4] hover:bg-[#F2EDE4] rounded-[2px] transition-colors duration-150 min-h-[42px] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 text-[#2C4033]" aria-hidden="true" />
                  <span>Rejouer la vidéo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowEndChoices(false)}
                  className="inline-flex items-center justify-center px-4 py-2.5 text-xs sm:text-sm font-medium text-[#FAF8F4] border border-[#FAF8F4]/45 hover:border-[#FAF8F4] rounded-[2px] transition-colors duration-150 min-h-[42px] cursor-pointer"
                >
                  Ne pas rejouer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {!fullBleed && (
        <figcaption className="mt-2 text-xs text-[#5F5A52] italic text-center">
          Présentation de l’institut · 14 cours du Danube, Serris
        </figcaption>
      )}
    </figure>
  );
}
