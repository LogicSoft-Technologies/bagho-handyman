"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceCards } from "@/data/serviceCards";
import { serviceGroups } from "@/data/site";

const previews = ["maintenance", "interior", "carpentry", "fixtures", "plumbing"];

// Video previews only for mouse users on devices and connections that can take it.
function canPreview() {
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !nav.connection?.saveData &&
    (nav.deviceMemory ?? 8) > 2
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="editorial-label">{children}</p>;
}

export function ServiceIndex() {
  const grid = useRef<HTMLDivElement>(null);
  const timers = useRef(new Map<HTMLElement, number>());

  useEffect(() => {
    const root = grid.current;
    const pending = timers.current;
    if (!root || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animations: Animation[] = [];
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry, order) => {
        animations.push(entry.target.animate(
          [{ opacity: 0, transform: "translateY(32px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 700, delay: order * 90, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" },
        ));
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    root.querySelectorAll(".service-visual-card").forEach((card) => observer.observe(card));
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      pending.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const play = (card: HTMLAnchorElement) => {
    const video = card.querySelector("video");
    if (!video || !canPreview()) return;
    window.clearTimeout(timers.current.get(card));
    // Short wait, so sweeping the mouse across doesn't load every video.
    timers.current.set(card, window.setTimeout(() => {
      video.play().then(() => {
        // Paint it on only once it is really playing.
        if (card.matches(":hover, :focus-visible")) card.classList.add("is-playing");
      }).catch(() => {});
    }, 150));
  };

  const stop = (card: HTMLAnchorElement) => {
    window.clearTimeout(timers.current.get(card));
    card.classList.remove("is-playing");
    // Pause after the video has wiped away, so it doesn't freeze or jump.
    timers.current.set(card, window.setTimeout(() => card.querySelector("video")?.pause(), 350));
  };

  return (
    <div className="service-card-grid" ref={grid}>
      {serviceCards.map((service, index) => (
        <Link
          key={service.id}
          href={`/services#${service.id}`}
          className="service-visual-card"
          onPointerEnter={(event) => { if (event.pointerType === "mouse") play(event.currentTarget); }}
          onPointerLeave={(event) => stop(event.currentTarget)}
          onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) play(event.currentTarget); }}
          onBlur={(event) => stop(event.currentTarget)}
        >
          <div className="service-card-image">
            <Image src={service.image} alt="" fill
              sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 37rem"
              style={{ objectPosition: service.position }} />
            <video className="service-card-preview" src={`/videos/card-${previews[index]}.mp4`}
              muted loop playsInline preload="none" aria-hidden="true" />
          </div>
          <span className="service-card-roller" aria-hidden="true" />
          <div className="service-card-copy">
            <div><h3>{service.title}</h3><p>{service.description}</p></div>
            <span className="service-card-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
            <div className="service-card-extra">
              <ul>
                {serviceGroups.find((group) => group.id === service.id)?.items.slice(0, 2)
                  .map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
          <span className="service-card-tape" aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
