import Link from "next/link";
import { ArrowRight, ClipboardCheck, Hammer, ShieldCheck, Wrench } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/layout/Container";
import { SectionLabel, ServiceIndex } from "@/components/sections/Editorial";
import { InlineMaintenanceStory } from "@/components/sections/InlineMaintenanceStory";
import MaintenancePhotoSequence from "@/components/sections/MaintenancePhotoSequence";

const tasks = [
  ["Door alignment & hardware", "Doors"],
  ["Patch drywall & match texture", "Walls"],
  ["Replace a leaking faucet", "Kitchen"],
  ["Refresh trim & paint", "Interiors"],
];
const pillars = [
  [ShieldCheck, "Veteran integrity", "Eight years of U.S. Naval service shape how we show up, communicate and stand behind our work."],
  [Hammer, "Hands-on experience", "20+ years of renovation and maintenance experience bring practical skill to every visit."],
  [Wrench, "Thoughtful planning", "Engineering and business training support clear estimates and careful execution."],
] as const;

export default function Home() {
  return <>
    <Hero />
    <section className="editorial-section">
      <Container>
        <div className="editorial-heading" data-reveal>
          <SectionLabel>Why Bagho</SectionLabel>
          <h2>Care for your home, <span>down to the details.</span></h2>
          <InlineMaintenanceStory />
        </div>
        <div className="standard-grid">
          {pillars.map(([Icon, title, description]) => <article className="standard-item" data-reveal key={title}>
            <Icon aria-hidden="true" size={25} />
            <h3>{title}</h3><p>{description}</p>
          </article>)}
        </div>
      </Container>
    </section>
    <MaintenancePhotoSequence />
    <section className="editorial-section work-section">
      <Container>
        <div className="editorial-heading" data-reveal>
          <SectionLabel>The maintenance list</SectionLabel>
          <h2>Small fixes. <span>One clear list.</span></h2>
          <p>Have a few things waiting to get done? Share your list and we’ll help plan the work.</p>
        </div>
        <div className="work-list" data-work-list>
          {tasks.map(([task, room], index) => <div className="work-row" data-work-row key={task}>
            <span className="index-number">0{index + 1}</span><strong>{task}</strong><span className="work-room">{room}</span>
            <span className="work-check" aria-hidden="true"><ClipboardCheck size={19}/></span>
          </div>)}
        </div>
      </Container>
    </section>
    <section className="editorial-section">
      <Container>
        <div className="editorial-heading" data-reveal>
          <SectionLabel>Our services</SectionLabel>
          <h2>What we can help with.</h2>
        </div>
        <ServiceIndex />
        <Link className="button button-navy editorial-link" href="/services">View all services <ArrowRight size={18}/></Link>
      </Container>
    </section>
    <section className="section section-wash">
      <Container><div className="cta-panel" data-reveal>
        <div><p className="kicker">Your next project</p><h2>Let’s get your list started.</h2><p>Tell us what needs attention and request a free estimate.</p></div>
        <Link className="button button-gold" href="/contact">Get a free estimate <ArrowRight size={18}/></Link>
      </div></Container>
    </section>
  </>;
}
