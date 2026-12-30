import Link from "next/link";
import { ArrowRight, CheckCircle2, Wrench } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/layout/Container";
import { serviceGroups } from "@/data/site";

const pillars = [
  [
    "Veteran Integrity — Honor, Courage & Commitment",
    "Guided by 8 years of U.S. Naval service, we show up on time, stand behind our word, and execute every task with discipline and pride.",
  ],
  [
    "20+ Years of Proven Experience",
    "More than two decades of hands-on renovation and maintenance brings seasoned skill, efficient problem-solving, and lasting craftsmanship.",
  ],
  [
    "Engineering & Business Rigor",
    "Technical precision, clear timelines, and transparent budgeting—backed by a B.S. in Mechanical Engineering and an MBA.",
  ],
];

export default function Home() {
  return (
    <>
      <Hero />
      <section className="section">
        <Container>
          <div className="center">
            <p className="kicker">Why homeowners trust us</p>
            <h2>Two Decades of Craftsmanship Built on Naval Core Values</h2>
            <p className="intro">
              Whether you have a growing honey-do list, a full room refresh, or
              a stubborn repair, we bring seasoned skill, integrity, and lasting
              quality to every doorstep.
            </p>
          </div>
          <div className="grid-3">
            {pillars.map(([title, text]) => (
              <article className="card" key={title}>
                <CheckCircle2 className="gold" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="section section-wash">
        <Container>
          <p className="kicker">Comprehensive home solutions</p>
          <h2>From Quick Fixes to Home Renovations — No Job Is Too Small</h2>
          <div className="service-grid">
            {serviceGroups.map((group) => (
              <article className="card" key={group.title}>
                <Wrench className="gold" />
                <h3>{group.title}</h3>
                <ul>
                  {group.items.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <Link
            className="button button-navy"
            style={{ marginTop: "2rem" }}
            href="/services"
          >
            View All Services <ArrowRight size={18} />
          </Link>
        </Container>
      </section>
      <section className="section">
        <Container>
          <div className="cta-panel">
            <div>
              <p className="kicker">Done right the first time — guaranteed</p>
              <h2>Book With Confidence</h2>
              <p>
                Backed by 8 years of Naval service and 20+ years of hands-on
                experience, we treat your home as if it were our own.
              </p>
            </div>
            <Link className="button button-gold" href="/contact">
              Get Your Free Estimate <ArrowRight size={18} />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
