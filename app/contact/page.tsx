import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site-data";

export default function ContactPage() {
  return (
    <div className="page-body">
      <PageHero
        eyebrow="Contact"
        title="Start with a conversation, then shape the right solution."
        description="Tell us what you want to build, improve, or secure. NTCD will help translate the requirement into a clearer technical direction."
        primaryCta={{ href: `mailto:${site.contactEmail}`, label: "Email NTCD" }}
        secondaryCta={{ href: "/services", label: "See services" }}
      />

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-copy">
              <SectionHeading
                eyebrow="Send inquiry"
                title="Tell us what you are building."
                description="Share the scope, timeline, and service area you want to explore. We will start from the business goal, then shape the right technical next step."
              />

              <div className="contact-details">
                <div className="contact-detail">
                  <span>Email</span>
                  <a className="text-link" href={`mailto:${site.contactEmail}`}>
                    {site.contactEmail}
                  </a>
                </div>

                <div className="contact-detail">
                  <span>Office</span>
                  <address>
                    {site.address.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
