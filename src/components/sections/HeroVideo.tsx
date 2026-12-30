"use client";

import { useEffect, useRef, useState } from "react";

type Props = { sources: string[]; className?: string };

export default function HeroVideo({ sources, className }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let inView = true;
    const update = () => {
      if (!inView || document.hidden || motion.matches || connection?.saveData) {
        element.pause();
      } else {
        void element.play().catch(() => {});
      }
    };
    const observer = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    }) : null;
    observer?.observe(element);
    update();
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      element.pause();
    };
  }, [index]);

  const advance = () => {
    setReady(false);
    setIndex((current) => (current + 1) % sources.length);
  };

  return <video key={sources[index]} ref={video} src={sources[index]} muted playsInline
    preload="none" aria-hidden="true" className={className}
    onPlaying={() => setReady(true)} onEnded={advance}
    onError={() => { if (sources.length > 1) advance(); }}
    style={{position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover",
      zIndex:-2, opacity: ready ? 1 : 0, transition:"opacity 320ms ease"}} />;
}
