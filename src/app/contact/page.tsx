import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { EstimateForm } from "@/components/forms/EstimateForm";
import { business } from "@/data/site";

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">Get in touch</p>
          <h1>Ready to Start Your Project or Cross Items Off Your List?</h1>
          <p>
            Tell us what needs fixing, installing, or renovating. We’ll get back
            to you promptly with honest answers and a straightforward estimate.
          </p>
        </div>
      </section>
      <section className="editorial-section">
        <div className="shell contact-layout">
          <div data-reveal>
            <p className="editorial-label">Veteran-owned & operated</p>
            <h2>{business.name}</h2>
            <p className="prose">
              Owner/operator: <strong>{business.owner}</strong>
            </p>
            <div className="contact-details">
              <p>
                <MapPin className="gold" size={20} />{" "}
                <strong>Service area</strong>
                <br />
                {business.serviceArea}
              </p>
              <p>
                <Clock3 className="gold" size={20} />{" "}
                <strong>Business hours</strong>
                <br />
                {business.hours}
              </p>
              <p>
                <Phone className="gold" size={20} />{" "}
                <strong>Direct phone</strong>
                <br />
                <a href={business.phoneHref}>{business.phone}</a>
              </p>
              <p>
                <Mail className="gold" size={20} /> <strong>Email</strong>
                <br />
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </p>
            </div>
          </div>
          <EstimateForm />
        </div>
      </section>
    </>
  );
}

