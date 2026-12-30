"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function CardMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window) || !Element.prototype.animate) return;

    const cards = Array.from(document.querySelectorAll<HTMLElement>("main .card, main .value, main .profile"));
    const animations = new Map<Element, Animation>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const animation = animations.get(entry.target);
        animation?.play();
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });

    cards.forEach((card, index) => {
      // Web Animations changes computed presentation without modifying React's HTML.
      const animation = card.animate(
        [
          { opacity: 0, translate: "0 22px", scale: ".96" },
          { opacity: 1, translate: "0 0", scale: "1" },
        ],
        {
          duration: 580,
          delay: (index % 3) * 75,
          easing: "cubic-bezier(.22, 1, .36, 1)",
          fill: "both",
        },
      );
      animation.pause();
      animation.currentTime = 0;
      animations.set(card, animation);
      void animation.finished.then(() => {
        animation.cancel();
        animations.delete(card);
      }).catch(() => {});
      observer.observe(card);
    });

    const stop = () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };
    const onMotionChange = () => { if (motion.matches) stop(); };
    motion.addEventListener("change", onMotionChange);
    return () => {
      motion.removeEventListener("change", onMotionChange);
      stop();
    };
  }, [pathname]);

  return null;
}
