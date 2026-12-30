"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { maintenancePhotos } from "@/data/maintenancePhotos";

export default function MaintenancePhotoSequence() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-photo-step]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.innerHeight * .52;
      let current = 0;
      steps.forEach((step, index) => {
        if (step.getBoundingClientRect().top <= marker) current = index;
      });
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <section className="photo-sequence" ref={section} aria-label="Maintenance in focus">
    <div className="shell photo-sequence-layout">
      <div className="sequence-visual">
        <div className="sequence-media">
          {maintenancePhotos.map((photo, index) => <div className={`sequence-frame ${active === index ? "is-active" : ""}`} key={photo.src} aria-hidden={active !== index}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 55vw" style={{objectPosition: photo.position}} />
          </div>)}
          <div className="sequence-count" aria-hidden="true">0{active + 1} / 0{maintenancePhotos.length}</div>
        </div>
        <div className="sequence-mobile-copy" aria-hidden="true">
          {maintenancePhotos.map((photo, index) => <div
            className={`sequence-mobile-slide ${active === index ? "is-active" : index > active ? "is-upcoming" : "is-past"}`}
            key={photo.title}>
            <span className="sequence-number">0{index + 1} / Maintenance in focus</span>
            <h2>{photo.title}</h2>
            <p>{photo.description}</p>
          </div>)}
        </div>
      </div>
      <div className="sequence-steps">
        {maintenancePhotos.map((photo, index) => <article data-photo-step className={`sequence-step ${active === index ? "is-active" : ""}`} key={photo.title}>
          <span className="sequence-number">0{index + 1} / Maintenance in focus</span>
          <h2>{photo.title}</h2>
          <p>{photo.description}</p>
        </article>)}
      </div>
    </div>
  </section>;
}


