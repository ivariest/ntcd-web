import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ServiceIcon } from "@/components/service-icon";
import { services } from "@/lib/site-data";

export default function ServicesPage() {
  return (
    <div className="page-body">
      <PageHero
        eyebrow="Services"
        title="Four service pillars, one consistent brand experience."
        description="The structure keeps every service easy to compare, easy to browse, and easy to expand later with more detail pages."
        primaryCta={{ href: "/contact", label: "Start an inquiry" }}
        secondaryCta={{ href: "/about", label: "Learn about NTCD" }}
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Service overview"
            title="Everything starts here"
            description="Each card leads to a dedicated service page with a clear problem, scope, and delivery style."
          />

          <div className="grid two">
            {services.map((service) => (
              <article className="service-card" key={service.slug}>
                <div className="service-card-top">
                  <span className="tag">{service.title}</span>
                  <ServiceIcon icon={service.icon} />
                </div>
                <h3>{service.summary}</h3>
                <p>{service.intro}</p>
                <Link href={`/services/${service.slug}`}>Open service page</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
