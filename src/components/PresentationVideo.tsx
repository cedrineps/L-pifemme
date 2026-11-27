import {useEffect, useRef, useState, type ChangeEvent} from 'react';
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';

interface PresentationVideoProps {
  className?: string;
  fullBleed?: boolean;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function PresentationVideo({
  className = '',
  fullBleed = false,
}: PresentationVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasStartedAutoplayRef = useRef(false);
  const userPausedRef = useRef(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [showEndChoices, setShowEndChoices] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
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
    const el = videoRef.current;
    if (!el) return;

    if (Number.isFinite(el.duration) && el.duration > 0) {
      setDuration(el.duration);
    }

    tryInitialAutoplay();
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const handleReplay = () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    setCurrentTime(0);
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

  const toggleFullscreen = async () => {
    const wrapper = containerRef.current;
    const videoEl = videoRef.current as
      | (HTMLVideoElement & {webkitEnterFullscreen?: () => void})
      | null;

    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // ignore
      }
      return;
    }

    if (wrapper?.requestFullscreen) {
      try {
        await wrapper.requestFullscreen();
        return;
      } catch {
        // fallback below
      }
    }

    if (videoEl?.webkitEnterFullscreen) {
      videoEl.webkitEnterFullscreen();
    }
  };

  const handleSeek = (e: ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    const el = videoRef.current;
    if (el && Number.isFinite(nextTime)) {
      el.currentTime = nextTime;
      const maxDuration = duration || 19.4;
      if (nextTime < maxDuration - 0.1) {
        setHasEnded(false);
        setShowEndChoices(false);
      }
    }
  };

  const syncDuration = () => {
    const el = videoRef.current;
    if (el && Number.isFinite(el.duration) && el.duration > 0) {
      setDuration(el.duration);
    }
  };

  const syncTime = () => {
    const el = videoRef.current;
    if (el && Number.isFinite(el.currentTime)) {
      setCurrentTime(el.currentTime);
    }
  };

  if (hasError) {
    return null;
  }

  const maxDuration = duration || 19.4;

  const frameClass = isFullscreen
    ? 'flex flex-col w-screen h-screen bg-[#CFC4B4]'
    : fullBleed
      ? 'overflow-hidden border-y border-[#DDD6C9] bg-[#CFC4B4]'
      : 'overflow-hidden rounded-[2px] border border-[#DDD6C9] bg-[#CFC4B4]';

  const stageClass = isFullscreen
    ? 'relative w-full flex-1 min-h-0 bg-[#CFC4B4]'
    : fullBleed
      ? 'relative w-full aspect-video sm:aspect-auto sm:h-[calc(100svh-12.5rem)] sm:min-h-[380px] sm:max-h-[820px] bg-[#CFC4B4]'
      : 'relative aspect-video w-full bg-[#CFC4B4]';

  return (
    <figure className={`flex flex-col ${className}`}>
      <div ref={containerRef} className={frameClass}>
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
            onLoadedMetadata={syncDuration}
            onDurationChange={syncDuration}
            onCanPlay={tryInitialAutoplay}
            onTimeUpdate={syncTime}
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
            className="w-full h-full object-contain block cursor-pointer"
          >
            <track
              kind="captions"
              src="/videos/epifemme-presentation.vtt"
              srcLang="fr"
              label="Français"
              default
            />
          </video>

          {showEndChoices && !isPlaying && (
            <div className="absolute inset-0 bg-[#3A352F]/70 flex flex-col items-center justify-center gap-3 px-4 text-center">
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

        {/* Barre de contrôle éditoriale avec timeline interactive */}
        <div className="bg-[#F2EDE4] border-t border-[#DDD6C9]">
          <div
            className={`px-3 sm:px-4 py-2 flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3.5 ${
              fullBleed && !isFullscreen ? 'max-w-6xl mx-auto lg:px-8' : ''
            }`}
          >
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
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] px-2.5 text-[#1E1D1A] bg-[#FAF8F4] hover:border-[#2C4033] hover:text-[#2C4033] border border-[#DDD6C9] rounded-[2px] transition-colors duration-150 shrink-0 cursor-pointer"
            >
              {hasEnded && !isPlaying ? (
                <RotateCcw className="w-4 h-4 text-[#2C4033]" aria-hidden="true" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              )}
            </button>

            <div className="flex-1 min-w-[140px] flex items-center gap-2.5">
              <span className="text-xs font-medium text-[#5F5A52] tabular-nums shrink-0 w-9 text-right">
                {formatTime(currentTime)}
              </span>

              <input
                type="range"
                min={0}
                max={maxDuration}
                step={0.05}
                value={Math.min(currentTime, maxDuration)}
                onChange={handleSeek}
                aria-label="Naviguer dans la timeline de la vidéo"
                aria-valuetext={`${formatTime(currentTime)} sur ${formatTime(maxDuration)}`}
                className="w-full h-2 rounded-[2px] bg-[#DDD6C9] cursor-pointer accent-[#2C4033] focus:outline-none"
              />

              <span className="text-xs text-[#5F5A52] tabular-nums shrink-0 w-9">
                {formatTime(maxDuration)}
              </span>
            </div>

            <button
              type="button"
              onClick={toggleMute}
              aria-pressed={!isMuted}
              aria-label={
                isMuted
                  ? 'Activer le son de la vidéo'
                  : 'Couper le son de la vidéo'
              }
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#1E1D1A] bg-[#FAF8F4] hover:border-[#2C4033] hover:text-[#2C4033] border border-[#2C4033]/35 rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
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
              onClick={toggleFullscreen}
              aria-pressed={isFullscreen}
              aria-label={
                isFullscreen
                  ? 'Quitter le mode plein écran'
                  : 'Afficher la vidéo en plein écran'
              }
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] px-2.5 text-[#1E1D1A] bg-[#FAF8F4] hover:border-[#2C4033] hover:text-[#2C4033] border border-[#DDD6C9] rounded-[2px] transition-colors duration-150 shrink-0 cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 text-[#2C4033]" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4 text-[#2C4033]" aria-hidden="true" />
              )}
            </button>
          </div>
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
