import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ServiceIcon } from "@/components/service-icon";
import { TextAnimate } from "@/components/text-animate";
import { metrics, process, reasons, services } from "@/lib/site-data";

export default function HomePage() {
  return (
    <div className="page-body">
      <PageHero
        eyebrow="PT Naga Tobing Cyber Development"
        title="Software, cloud, and cyber delivery partner."
        description="NTCD helps teams design, build, secure, and operate digital platforms with a practical engineering approach."
        primaryCta={{ href: "/contact", label: "Start a project" }}
        secondaryCta={{ href: "/services", label: "View services" }}
      />

      <section className="section trust-section">
        <div className="container">
          <div className="home-signal">
            <div className="signal-copy">
              <TextAnimate as="span" animation="blurIn" by="text" className="eyebrow">
                How NTCD helps
              </TextAnimate>
              <TextAnimate as="h2" animation="slideUp" by="word" duration={0.58}>
                Security-aware engineering from idea to production.
              </TextAnimate>
              <TextAnimate as="p" animation="fadeIn" by="text" delay={0.14} duration={0.7}>
                We integrate software development, UI/UX, infrastructure, and
                cyber readiness into one delivery process. From the first scope
                discussion to deployment, every project is shaped to be usable,
                scalable, and easier to operate securely.
              </TextAnimate>
            </div>

            <div className="signal-system" aria-hidden="true">
              <div className="system-card main-system-card">
                <span>Delivery OS</span>
                <strong>One team, four connected capabilities.</strong>
              </div>
              <div className="system-lanes">
                {["Software product", "Cloud foundation", "Security baseline", "Academy enablement"].map(
                  (item, index) => (
                    <div className="system-lane" key={item}>
                      <span>0{index + 1}</span>
                      <p>{item}</p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="metric-ribbon">
            {metrics.map((metric, index) => (
              <div className="metric-chip" key={metric.label}>
                <span>0{index + 1}</span>
                <strong>{metric.value}</strong>
                <p>{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What we build"
            title="Digital products, interfaces, infrastructure, and security in one delivery system."
            description="The foundation is intentionally simple: clear service pillars, strong visual rhythm, and enough space for future case studies and WordPress-managed content."
            animated
          />

          <div className="service-showcase magic-bento">
            {services.map((service, index) => (
              <article className={`service-card bento-${index + 1}`} key={service.slug}>
                <div className="service-card-top">
                  <span className="tag">0{index + 1}</span>
                  <ServiceIcon icon={service.icon} />
                </div>
                <TextAnimate as="h3" animation="scaleUp" by="text" duration={0.45}>
                  {service.title}
                </TextAnimate>
                <TextAnimate as="p" animation="fadeIn" by="text" delay={0.08} duration={0.55}>
                  {service.intro}
                </TextAnimate>
                <ul className="list">
                  {service.focus.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link href={`/services/${service.slug}`}>Read more</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container">
          <div className="why-layout">
            <div className="why-content">
              <SectionHeading
                eyebrow="Why NTCD"
                title="Practical technology delivery with security thinking built in."
                description="NTCD is shaped for companies that want a partner who can understand the business goal, build the digital product, and keep the technical foundation ready for growth."
                animated
              />
              <div className="why-cards">
                {reasons.map((reason, index) => (
                  <div className="why-card" key={reason.title}>
                    <span>0{index + 1}</span>
                    <TextAnimate as="h3" animation="slideUp" by="word" duration={0.45}>
                      {reason.title}
                    </TextAnimate>
                    <TextAnimate as="p" animation="fadeIn" by="text" delay={0.08} duration={0.55}>
                      {reason.text}
                    </TextAnimate>
                  </div>
                ))}
              </div>
            </div>

            <div className="why-proof">
              <TextAnimate as="span" animation="blurIn" by="text" className="eyebrow">
                Operating principles
              </TextAnimate>
              <TextAnimate as="h3" animation="slideUp" by="word" duration={0.52}>
                Professional delivery without unnecessary complexity.
              </TextAnimate>
              <div className="proof-list">
                <p>Clear scope before build</p>
                <p>Security-aware implementation</p>
                <p>Reusable technical foundation</p>
                <p>CMS-ready content structure</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Delivery model"
            title="Simple process, clear ownership, less confusion."
            description="The structure should make it obvious how NTCD works from first conversation to final delivery."
            animated
          />

          <div className="process-flow">
            {process.map((item) => (
              <div className="card process-node" key={item.step}>
                <span className="kicker">{item.step}</span>
                <TextAnimate as="h3" animation="slideUp" by="word" duration={0.45}>
                  {item.title}
                </TextAnimate>
                <TextAnimate as="p" animation="fadeIn" by="text" delay={0.08} duration={0.55}>
                  {item.text}
                </TextAnimate>
              </div>
            ))}
            <span className="beam beam-one" aria-hidden="true" />
            <span className="beam beam-two" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="home-cta-panel">
            <div>
              <TextAnimate as="h2" animation="scaleUp" by="text" duration={0.58}>
                Build a sharper digital foundation with NTCD.
              </TextAnimate>
            </div>
            <div className="editorial-copy">
              <TextAnimate as="p" animation="fadeIn" by="text" delay={0.16} duration={0.7}>
                Talk to us about software, cloud, security, or academy programs
                that need a practical delivery partner.
              </TextAnimate>
              <Link className="button" href="/contact">
                Talk to NTCD
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
