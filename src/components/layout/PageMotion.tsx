"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type Effect = "wipe" | "rise" | "slide" | "lift";

const frames: Record<Effect, Keyframe[]> = {
  wipe: [
    { clipPath: "inset(0 100% 0 0)", translate: "0 12px" },
    { clipPath: "inset(0 0% 0 0)", translate: "0 0" },
  ],
  rise: [
    { opacity: 0, translate: "0 28px" },
    { opacity: 1, translate: "0 0" },
  ],
  slide: [
    { opacity: 0, translate: "-24px 0" },
    { opacity: 1, translate: "0 0" },
  ],
  lift: [
    { opacity: 0, translate: "0 24px", scale: ".98" },
    { opacity: 1, translate: "0 0", scale: "1" },
  ],
};

export default function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Map<HTMLElement, Animation>();
    let observer: IntersectionObserver | undefined;

    const stop = () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };

    if (!reduced.matches && "IntersectionObserver" in window && typeof Element.prototype.animate === "function") {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animations.get(entry.target as HTMLElement)?.play();
          observer?.unobserve(entry.target);
        });
      }, { threshold: 0.12 });

      const targets = new Map<HTMLElement, Effect>();
      const add = (selector: string, effect: Effect) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((element) => targets.set(element, effect));
      };
      add("main [data-reveal]:not(.editorial-heading)", "rise");
      add("main .standard-item, main .cta-panel, main .profile, main .form-card", "lift");
      add("main .service-index-row, main .service-detail", "slide");

      add("main [data-photo-step]", "rise");

      let index = 0;
      targets.forEach((effect, element) => {
        if (element.getBoundingClientRect().top < window.innerHeight * .92) return;
        // Web Animations changes presentation without changing React's HTML.
        const animation = element.animate(frames[effect], {
          duration: effect === "wipe" ? 850 : 700,
          delay: (index++ % 3) * 55,
          easing: "cubic-bezier(.22,1,.36,1)",
          fill: "both",
        });
        animation.pause();
        animation.currentTime = 0;
        animations.set(element, animation);
        void animation.finished.then(() => {
          animation.cancel();
          animations.delete(element);
        }).catch(() => {});
        observer?.observe(element);
      });
    }

    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Node)) return;
      animations.forEach((animation, element) => {
        if (element.contains(event.target as Node)) {
          animation.play();
          observer?.unobserve(element);
        }
      });
    };
    const onMotionChange = () => { if (reduced.matches) stop(); };
    document.addEventListener("focusin", onFocus);
    reduced.addEventListener("change", onMotionChange);
    return () => {
      stop();
      document.removeEventListener("focusin", onFocus);
      reduced.removeEventListener("change", onMotionChange);
    };
  }, [pathname]);

  return <div className="page-scroll-progress" aria-hidden="true" />;
}

