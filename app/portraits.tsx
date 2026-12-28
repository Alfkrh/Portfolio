"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(update: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

const photos = [
  [2, "bersedekap mengenakan jas almamater"],
  [6, "tersenyum mengenakan kemeja biru tua"],
  [1, "mengangkat kedua tangan di depan dada"],
  [3, "mengenakan setelan jas hitam"],
  [5, "berpose dengan kedua tangan di bawah dagu"],
  [4, "merapikan jas almamater"],
] as const;

export function Portraits({ name }: { name: string }) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useSyncExternalStore(subscribeMotion,
    () => window.matchMedia(motionQuery).matches, () => false);
  const [autoplay, setAutoplay] = useState<boolean | null>(null);
  const playing = autoplay ?? !reducedMotion;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % photos.length), 4000);
    return () => window.clearTimeout(timer);
  }, [index, playing]);
  const [id, description] = photos[index];
  function move(step: number) {
    setIndex(current => (current + step + photos.length) % photos.length);
  }
  const button = "grid size-11 place-items-center rounded-full hover:bg-white/10 hover:text-accent";
  return <div className="portraits relative" role="group" aria-label="Foto profil">
    <Image key={id} className="motion-safe:animate-[portrait-in_450ms_ease-out]" src={`/alif-${id}.webp`} alt={`${name} ${description}`} width={900} height={1100}
      loading="eager" fetchPriority="high" unoptimized/>
    <div className="flex items-center justify-center gap-3 mt-2">
      <button className={button} type="button" aria-label="Foto sebelumnya" onClick={() => move(-1)}><ChevronLeft aria-hidden/></button>
      <span className="text-sm text-muted tabular-nums" aria-live={playing ? "off" : "polite"} aria-atomic="true">
        {index + 1} / {photos.length}<span className="sr-only"> {description}</span>
      </span>
      <button className={button} type="button" aria-label="Foto berikutnya" onClick={() => move(1)}><ChevronRight aria-hidden/></button>
      <button className={button} type="button" aria-label={playing ? "Jeda tayangan foto" : "Putar tayangan foto"} onClick={() => setAutoplay(!playing)}>
        {playing ? <Pause size={18} aria-hidden/> : <Play size={18} aria-hidden/>}
      </button>
    </div>
  </div>;
}
