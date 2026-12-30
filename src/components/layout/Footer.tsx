import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { business } from "@/data/site";
import { serviceCards } from "@/data/serviceCards";
import "./footer.css";

const pages = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Eric" },
  { href: "/mission", label: "Mission & values" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bf">
      <div className="bf-tape" aria-hidden="true" />

      <div className="shell bf-invite">
        <h2>Let’s take care of your home.</h2>
        <div className="bf-actions">
          <Link className="button button-gold" href="/contact">
            Request a free estimate <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <p>or call <a href={business.phoneHref}>{business.phone}</a></p>
        </div>
      </div>

      <div className="shell bf-grid">
        <div className="bf-about">
          <p className="bf-name">{business.name}</p>
          <p>Veteran-owned and operated. Affordable handyman and renovation services built on Honor, Courage, and Commitment.</p>
          <p className="bf-motto">We do your job as if it’s our own; no job is too small.</p>
        </div>

        <nav aria-label="Services">
          <h3>Services</h3>
          <ul>
            {serviceCards.map((service) => (
              <li key={service.id}>
                <Link className="bf-link" href={`/services#${service.id}`}>{service.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer">
          <h3>Company</h3>
          <ul>
            {pages.map((page) => (
              <li key={page.href}>
                <Link className="bf-link" href={page.href}>{page.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3>Get in touch</h3>
          <ul className="bf-contact">
            <li><Phone size={18} aria-hidden="true" /><a className="bf-link" href={business.phoneHref}>{business.phone}</a></li>
            <li><Mail size={18} aria-hidden="true" /><a className="bf-link" href={`mailto:${business.email}`}>{business.email}</a></li>
            <li><MapPin size={18} aria-hidden="true" /><span>{business.serviceArea}</span></li>
          </ul>
        </div>
      </div>

      <div className="shell bf-bottom">
        <p>© {2026} {business.name}. All rights reserved.</p>
        <p className="bf-values">Honor • Courage • Commitment</p>
      </div>
    </footer>
  );
}
