"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasMenu: true },
  { label: "About Us", href: "/about" },
  { label: "Mission & Values", href: "/mission" },
  { label: "Contact", href: "/contact" },
];

function LogoMark() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 41 24 8l19 33" />
      <path d="M15 39 29 23" />
      <path d="M23 16l11 10-4.5 4-11-10z" fill="currentColor" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 36);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const mode = isHome && !isScrolled ? "is-over-hero" : "is-solid";

  return (
    <header className={`site-header ${mode}`}>
      <div className="shell header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">
            <LogoMark />
          </span>
          <span>
            <strong>
              Bagho Handyman Services, <em>LLC</em>
            </strong>
            <small>Fix • Improve • Maintain</small>
          </span>
        </Link>

        <nav aria-label="Main navigation">
          {links.map(({ label, href, hasMenu }) => (
            <Link
              key={href}
              href={href}
              className={pathname === href ? "is-active" : undefined}
            >
              {label}
              {hasMenu && <ChevronDown size={14} aria-hidden="true" />}
            </Link>
          ))}
        </nav>

        <Link className="button button-gold header-cta" href="/contact">
          Request a Free Estimate <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}