import {PresentationVideo} from '@/src/components/PresentationVideo';

export function Hero() {
  return (
    <section id="haut" className="border-b border-[#DDD6C9]">
      {/* Vidéo de présentation plein écran */}
      <PresentationVideo fullBleed className="w-full" />
    </section>
  );
}
