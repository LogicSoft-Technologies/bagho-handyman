import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/sections/Editorial";

const values = [
  ["Our Motto", "“We do your job as if it’s our own; no job is too small.”"],
  ["Our Core Values", "Honor, Courage, and Commitment, brought from eight years of Naval service to every home we serve."],
  ["Our Mission", "To provide affordable handyman services with the highest craftsmanship."],
  ["Our Vision", "To be the handyman of choice in Central Florida through integrity, reliability, and lasting quality."],
];
export default function MissionPage() {
  return <>
    <section className="page-hero"><div className="shell">
      <p className="kicker">What drives every project</p><h1>Our Motto, Core Values, Mission & Vision</h1>
      <p>The standard behind every repair, maintenance visit, and renovation project we undertake.</p>
    </div></section>
    <section className="editorial-section work-section"><div className="shell">
      <div className="editorial-heading" data-reveal><SectionLabel>The Bagho standard</SectionLabel>
        <h2>Built on <span>Honor, Courage & Commitment.</span></h2></div>
      <div className="service-index">{values.map(([title, text], index) => <article className="service-index-row" data-reveal key={title}>
        <span className="index-number">0{index + 1}</span><span><strong>{title}</strong><small>{text}</small></span>
      </article>)}</div>
    </div></section>
    <section className="section"><div className="shell"><div className="cta-panel" data-reveal>
      <div><p className="kicker">Let’s talk about your home</p><h2>Ready to cross items off your list?</h2><p>Get straightforward answers and a free estimate for your next project.</p></div>
      <Link className="button button-gold" href="/contact">Request an estimate <ArrowRight size={18}/></Link>
    </div></div></section>
  </>;
}
