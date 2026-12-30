"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { maintenancePhotos } from "@/data/maintenancePhotos";
import "./inline-story.css";

const photos = maintenancePhotos.slice(0, 3);

const MOVE_EVERY = 6000; // ms the photos stay put before they all move

// Which photo each of the six spots shows. The photos alternate between
// spots 1, 2, 4 (first load) and spots 0, 3, 5.
const SPOT_PHOTOS = [0, 0, 1, 1, 2, 2];
const FIRST_SPOTS = [1, 2, 4];

type SpotState = { photo: number; open: boolean };

function useWanderingPhotos(visible: boolean): SpotState[] {
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    if (!visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) setMoved((value) => !value);
    }, MOVE_EVERY);

    return () => window.clearInterval(timer);
  }, [visible]);

  return SPOT_PHOTOS.map((photo, spot) => ({
    photo,
    open: FIRST_SPOTS.includes(spot) !== moved,
  }));
}

function Spot({ photo, open }: SpotState) {
  const { src, position } = photos[photo];

  return (
    <span className={`story-gap ${open ? "is-open" : ""}`} aria-hidden="true">
      <span className="story-pill">
        <Image
          src={src}
          alt=""
          fill
          sizes="200px"
          loading="lazy"
          style={{ objectFit: "cover", objectPosition: position }}
        />
      </span>
    </span>
  );
}

export function InlineMaintenanceStory() {
  const story = useRef<HTMLParagraphElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!story.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(story.current);
    return () => observer.disconnect();
  }, []);
  const spots = useWanderingPhotos(visible);


  // Each word is grouped with its spot (and punctuation) so they wrap together.
  return (
    <p ref={story} className="inline-story">
      <span className="story-word">From<Spot {...spots[0]} /></span>{" "}
      fitting new{" "}
      <span className="story-word">hardware<Spot {...spots[1]} />,</span>{" "}
      refreshing a{" "}
      <span className="story-word">room<Spot {...spots[2]} /></span>{" "}
      and{" "}
      <span className="story-word">tending<Spot {...spots[3]} /></span>{" "}
      to a plumbing{" "}
      <span className="story-word">fixture<Spot {...spots[4]} />,</span>{" "}
      we help keep your{" "}
      <span className="story-word">home<Spot {...spots[5]} /></span>{" "}
      in good shape.
    </p>
  );
}




