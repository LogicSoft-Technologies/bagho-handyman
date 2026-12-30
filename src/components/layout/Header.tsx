"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, X } from "lucide-react";
import BaghoLogo from "@/components/BaghoLogo";
import { business, serviceGroups } from "@/data/site";
import "./header-nav.css";
import "./header-nav-motion.css";

// Long enough for the panels to slide out before the menu is removed.
const CLOSE_MS = 660;

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Mission", href: "/mission" },
];
const searchItems = [
  ...links,
  { label: "Contact", href: "/contact" },
  ...serviceGroups.map((group) => ({
    label: group.title, href: "/services", keywords: group.items.join(" "),
  })),
];

function MenuLines() {
  return (
    <svg width="36" height="30" viewBox="0 0 36 30" fill="none" aria-hidden="true">
      <path d="M1 4H22 M8 15H29 M15 26H35" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [panel, setPanel] = useState<"menu" | "search" | null>(null);
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const getY = () => Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight));
    let low = getY();
    let high = low;
    let concealed = false;
    let frame = 0;
    setScrolled(low > 32);
    setHidden(false);

    const update = () => {
      frame = 0;
      const y = getY();
      setScrolled(y > 32);

      if (panel || y <= 32) {
        concealed = false;
        low = high = y;
        setHidden(false);
        return;
      }

      if (concealed) {
        high = Math.max(high, y);
        if (high - y >= 20) {
          concealed = false;
          low = y;
          setHidden(false);
        }
      } else {
        low = Math.min(low, y);
        if (y > 112 && y - low >= 36) {
          concealed = true;
          high = y;
          setHidden(true);
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [pathname, panel]);

  useEffect(() => {
    const element = dialog.current;
    if (!element || !panel) return;
    if (!element.open) element.showModal();
    void element.offsetWidth; // paint the closed position first, so the slide can run
    element.dataset.state = "open";
    if (panel === "search") searchInput.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [panel]);

  // Runs once the menu has really closed.
  const finish = () => {
    window.clearTimeout(timer.current);
    delete dialog.current?.dataset.state;
    setPanel(null);
    setQuery("");
    setSubmitted("");
  };

  // Slide out first, then close.
  const close = () => {
    const element = dialog.current;
    if (!element?.open || element.dataset.state === "closing") return;
    element.dataset.state = "closing";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(() => { element.close(); finish(); }, still ? 0 : CLOSE_MS);
  };

  const results = submitted ? searchItems.filter((item) => {
    const text = (item.label + " " + ("keywords" in item ? item.keywords : "")).toLowerCase();
    return submitted.toLowerCase().split(/\s+/).every((word) => text.includes(word));
  }) : [];
  const logo = (
    <Link href="/" className="bagho-nav-logo" onClick={close} aria-label="Bagho Handyman Services home">
      <BaghoLogo variant="tight" width={120} textColor="#ffffff" />
    </Link>
  );

  return (
    <header data-site-header className={`bagho-nav-header ${scrolled || pathname !== "/" ? "bagho-nav-solid" : ""} ${hidden && !panel ? "bagho-nav-hidden" : ""}`}>
      <div className="bagho-nav-toolbar">
        <button className="bagho-nav-trigger" type="button" aria-label="Open navigation menu" aria-haspopup="dialog" onClick={() => setPanel("menu")}>
          <MenuLines />
        </button>
        {logo}
        <button className="bagho-nav-trigger bagho-nav-search-trigger" type="button" aria-label="Search this website" aria-haspopup="dialog" onClick={() => setPanel("search")}>
          <Search size={31} strokeWidth={2} />
        </button>
      </div>
      <dialog ref={dialog} className="bagho-nav-overlay" aria-label="Website navigation"
        onCancel={(event) => { event.preventDefault(); close(); }} onClose={finish}>
        <div className="bagho-nav-overlay-back" aria-hidden="true" />
        <div className="bagho-nav-overlay-panel">
          <nav aria-label="Main navigation" className="bagho-nav-links">
            {links.map(({ label, href }) => (
              <Link key={href} href={href} onClick={close} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
            ))}
            <div className="bagho-nav-secondary">
              <Link href="/contact" onClick={close}>Contact us</Link>
              <Link href="/contact" onClick={close}>Request a free estimate</Link>
              <a href={business.phoneHref}>{business.phone}</a>
            </div>
          </nav>
        </div>
        <div className="bagho-nav-toolbar bagho-nav-overlay-toolbar">
          <button className="bagho-nav-trigger" type="button" aria-label="Close navigation" onClick={close}><X size={34} strokeWidth={1.6} /></button>
          {logo}
          <form className="bagho-nav-search-form" role="search" onSubmit={(event) => { event.preventDefault(); setSubmitted(query.trim()); }}>
            <input ref={searchInput} type="search" aria-label="Search Bagho pages and services" placeholder="Search..." value={query}
              onChange={(event) => { setQuery(event.target.value); setSubmitted(""); }} />
            <button type="submit">Search</button>
          </form>
        </div>
        {submitted && (
          <section className="bagho-nav-results" aria-live="polite">
            <h2>Search results</h2>
            {results.length ? results.map((item) => <Link key={item.label} href={item.href} onClick={close}>{item.label}</Link>) : <p>No matching pages. Try “repair” or “services”.</p>}
          </section>
        )}
      </dialog>
    </header>
  );
}

export default Header;

