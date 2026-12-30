import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceDirectory from "@/components/sections/ServiceDirectory";
import { SectionLabel } from "@/components/sections/Editorial";

export default function ServicesPage() {
  return <>
    <section className="page-hero"><div className="shell">
      <p className="kicker">Comprehensive home solutions</p>
      <h1>From Quick Fixes to Home Renovations</h1>
      <p>Bagho Handyman Services handles the repairs, installations, and renovation projects on your home’s list.</p>
    </div></section>
    <section className="editorial-section"><div className="shell">
      <div className="editorial-heading" data-reveal>
        <SectionLabel>Service directory</SectionLabel>
        <h2>Find the right <span>help.</span></h2>
        <p>Explore our maintenance and improvement services. Open a category to see what we can help with.</p>
      </div>
      <ServiceDirectory />
      <Link className="button button-navy editorial-link" href="/contact">Send your to-do list <ArrowRight size={18}/></Link>
    </div></section>
  </>;
}


