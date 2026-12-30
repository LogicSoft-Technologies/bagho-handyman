import Link from "next/link";
import { ArrowRight, Cog, House, ShieldCheck, Wrench } from "lucide-react";
import HeroVideo from "@/components/sections/HeroVideo";

const HERO_VIDEOS = ["/videos/drill-lite.mp4", "/videos/paint-lite.mp4", "/videos/clean-lite.mp4"];

const credentials = [
  { icon: House, primary: "5+ Years", secondary: "U.S. Trusted Service" },
  { icon: Wrench, primary: "20+ Years", secondary: "Renovation & Maintenance" },
  { icon: Cog, primary: "B.S. Mechanical Engineering (ODU)" },
  { icon: ShieldCheck, primary: "MBA (SMU)" },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <HeroVideo sources={HERO_VIDEOS} className="hero-bg" />
      <div className="hero-overlay" data-tone="dark" aria-hidden="true" />
      <div className="container hero-content !pt-36 md:!pt-56">
        <p className="hero-kicker">
          <span aria-hidden="true" />
          Your Trusted Handyman Partner in Florida
        </p>
        <h1 id="hero-heading">Handyman Services<br />in <span>Central Florida</span></h1>
        <p className="hero-lead">
          From repairs and home maintenance to thoughtful upgrades, we handle
          your to-do list with honest work and craftsmanship you can see.
        </p>
        <div className="actions">
          <Link className="button button-gold" href="/contact">
            Get a Free Estimate <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link className="hero-services-link" href="/services">
            <span>View Services</span>
          </Link>
        </div>
      </div>
      <div className="hero-trust-bar">
        <div className="container hero-trust-grid">
          {credentials.map(({ icon: Icon, primary, secondary }) => (
            <div className="hero-trust-item" key={primary}>
              <Icon aria-hidden="true" />
              <span><strong>{primary}</strong>{secondary && <small>{secondary}</small>}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


