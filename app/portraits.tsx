"use client";

import Image from "next/image";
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
  return <button type="button" className="portraits relative block"
    onClick={() => setAutoplay(!playing)}
    aria-label={playing ? "Jeda tayangan foto" : "Putar tayangan foto"}>
    <Image key={id} className="motion-safe:animate-[portrait-in_450ms_ease-out]" src={`/alif-${id}.webp`} alt={`${name} ${description}`} width={900} height={1100}
      loading="eager" fetchPriority="high" unoptimized/>
  </button>;
}
