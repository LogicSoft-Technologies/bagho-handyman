"use client";

import { useEffect, useRef } from "react";
import { serviceGroups } from "@/data/site";

export default function ServiceDirectory() {
  const directory = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const openLinkedCategory = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      const detail = Array.from(directory.current?.querySelectorAll("details") ?? [])
        .find((item) => item.id === id);
      if (detail) detail.open = true;
    };
    openLinkedCategory();
    window.addEventListener("hashchange", openLinkedCategory);
    return () => window.removeEventListener("hashchange", openLinkedCategory);
  }, []);

  return <div ref={directory} className="service-details" style={{marginTop:"3rem"}}>
    {serviceGroups.map((group, index) => <details className="service-detail" id={group.id} key={group.id} data-reveal>
      <summary><span className="index-number">0{index + 1}</span>{group.title}</summary>
      <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
    </details>)}
  </div>;
}
