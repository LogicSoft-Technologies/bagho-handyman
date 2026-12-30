import Link from "next/link";
import { Award, ArrowRight } from "lucide-react";
import { business, credentials } from "@/data/site";
import { SectionLabel } from "@/components/sections/Editorial";

export default function AboutPage() {
  return <>
    <section className="page-hero"><div className="shell">
      <p className="kicker">Leadership & background</p>
      <h1>Meet Eric Bagho — Owner, Operator & U.S. Navy Veteran</h1>
      <p>A seasoned professional who takes genuine pride in the work done for Central Florida homeowners.</p>
    </div></section>
    <section className="editorial-section"><div className="shell about-layout">
      <div data-reveal>
        <div className="editorial-heading"><SectionLabel>Built on service and skill</SectionLabel>
          <h2>Craftsmanship guided by <span>integrity.</span></h2></div>
        <p className="prose">Bagho Handyman Services was built on a simple principle. Homeowners deserve a reliable professional who treats every home with patience, precision, and respect.</p>
        <p className="prose">Before founding Bagho Handyman Services, Eric served eight years in the U.S. Navy. Honor, courage, commitment, and clear communication guide his work with every client.</p>
        <p className="prose">Two decades of field experience, an engineering degree, and MBA training support careful planning and transparent estimates.</p>
        <Link href="/contact" className="button button-navy editorial-link">Work with Eric <ArrowRight size={18}/></Link>
      </div>
      <aside className="profile" data-reveal><Award className="gold" size={32}/>
        <h3>{business.owner}</h3><strong className="gold">Owner & Operator</strong><p>{business.serviceArea}</p>
        <p className="kicker" style={{marginTop:"2rem"}}>Credentials & experience</p>
        {credentials.map(item => <div className="credential" key={item}>{item}</div>)}
      </aside>
    </div></section>
  </>;
}
