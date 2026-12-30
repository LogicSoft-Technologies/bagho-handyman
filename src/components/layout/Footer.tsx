import Link from "next/link";
import { business } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <h2>{business.name}</h2>
          <p>
            Veteran-owned and operated. Affordable handyman and renovation
            services built on Honor, Courage, and Commitment.
          </p>
          <p className="footer-motto">
            We do your job as if it’s our own; no job is too small.
          </p>
        </div>
        <div>
          <b>Quick links</b>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About Eric</Link>
          <Link href="/mission">Mission & Values</Link>
          <Link href="/contact">Request an Estimate</Link>
        </div>
        <div>
          <b>Service area</b>
          <p>
            St. Cloud, FL
            <br />
            Orlando, FL
            <br />
            Lake Nona & Kissimmee
            <br />
            Surrounding Central Florida
          </p>
        </div>
      </div>
      <div className="shell footer-bottom">
        © 2026 {business.name}. All rights reserved.
        <span>Honor • Courage • Commitment</span>
      </div>
    </footer>
  );
}
