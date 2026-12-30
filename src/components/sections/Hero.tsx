import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cog, House, Play, ShieldCheck, Wrench } from "lucide-react";

const credentials = [
  { icon: House, primary: "5+ Years", secondary: "U.S. Trusted Service" },
  { icon: Wrench, primary: "20+ Years", secondary: "Renovation & Maintenance" },
  { icon: Cog, primary: "B.S. Mechanical Engineering (ODU)" },
  { icon: ShieldCheck, primary: "MBA (SMU)" },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <Image
        src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=2200&q=85"
        alt="Professional handyman completing a home repair project"
        fill
        priority
        sizes="100vw"
        className="hero-bg"
      />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-content">
        <p className="hero-kicker">
          <span aria-hidden="true" />
          Your Trusted Handyman Partner in Florida
        </p>
        <h1 id="hero-heading">
          Handyman Services
          <br />
          in <span>Central Florida</span>
        </h1>
        <p className="hero-lead">
          From repairs and home maintenance to thoughtful upgrades, we handle
          your to-do list with honest work and craftsmanship you can see.
        </p>
        <div className="actions">
          <Link className="button button-gold" href="/contact">
            Get a Free Estimate <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link className="hero-services-link" href="/services">
            <span className="play-circle">
              <Play size={16} fill="currentColor" aria-hidden="true" />
            </span>
            <span>View Services</span>
          </Link>
        </div>
      </div>

      <div className="hero-trust-bar">
        <div className="container hero-trust-grid">
          {credentials.map(({ icon: Icon, primary, secondary }) => (
            <div className="hero-trust-item" key={primary}>
              <Icon aria-hidden="true" />
              <span>
                <strong>{primary}</strong>
                {secondary && <small>{secondary}</small>}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}