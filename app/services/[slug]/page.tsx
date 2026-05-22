import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { TextAnimate } from "@/components/text-animate";
import { services } from "@/lib/site-data";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

const processDescriptions: Record<string, string> = {
  Discover: "Align business objectives, users, constraints, and delivery priorities before execution starts.",
  Design: "Translate the requirement into clear flows, interface direction, and an implementation-ready structure.",
  Build: "Execute the product with steady checkpoints, reusable code, and delivery visibility.",
  Test: "Review quality, usability, and technical reliability before the release moves forward.",
  Launch: "Coordinate release, handover, and early support so the rollout feels controlled.",
  Support: "Stabilize after launch and improve the product based on real usage and new needs.",
  Assess: "Review the current condition, identify gaps, and clarify the strongest next step.",
  Architect: "Define the target architecture, dependencies, and operating model with less ambiguity.",
  Migrate: "Move workloads or environments with a plan that reduces disruption and technical risk.",
  Stabilize: "Resolve early operational issues and tighten the foundation after major changes.",
  Monitor: "Establish visibility, ownership, and operational signals for the environment.",
  Optimize: "Improve performance, resilience, and cost efficiency once the baseline is in place.",
  Prioritize: "Rank findings and focus the team on remediation work that matters most first.",
  Harden: "Apply practical controls, configuration improvements, and security safeguards.",
  Educate: "Align internal teams around safer habits, clearer roles, and security awareness.",
  Validate: "Re-check the controls and confirm the environment is improving as intended.",
  Improve: "Continue strengthening the program through repeatable reviews and iterative updates.",
  Define: "Clarify who the program is for, what they need to learn, and what success looks like.",
  Deliver: "Run sessions, materials, and facilitation in a format matched to the audience.",
  Practice: "Move beyond theory through guided exercises, applied scenarios, and hands-on work.",
  Grow: "Expand the program into a repeatable learning track that can continue over time."
};

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug
  }));
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="page-body">
      <PageHero
        eyebrow="Service detail"
        title={service.title}
        description={service.intro}
        primaryCta={{ href: "/contact", label: service.cta }}
        secondaryCta={{ href: "/services", label: "Back to services" }}
        imageSrc={service.heroImage}
        variant="image"
      />

      <section className="section">
        <div className="container">
          <div className="service-editorial-hero">
            <div className="service-editorial-copy">
              <TextAnimate as="span" animation="blurIn" by="text" className="eyebrow">
                Service focus
              </TextAnimate>
              <TextAnimate as="h2" animation="slideUp" by="word" duration={0.58}>
                {service.focusHeading}
              </TextAnimate>
              <TextAnimate as="p" animation="fadeIn" by="text" delay={0.12} duration={0.7}>
                {[service.summary, service.problem].join(" ")}
              </TextAnimate>
            </div>

            <div className="service-editorial-visual">
              <div className="service-editorial-media service-editorial-media-detail">
                <Image
                  src={service.detailImage}
                  alt={`${service.title} illustration`}
                  fill
                  sizes="(max-width: 1120px) 100vw, 620px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section service-focus-section">
        <div className="container">
          <div className="service-capability-layout">
            <div className="service-capability-copy">
              <SectionHeading
                eyebrow="Capabilities"
                title="Capabilities shaped around real delivery needs"
                description="The scope is framed to help buyers understand what NTCD can actually execute, support, and hand over."
                animated
              />
            </div>

            <div className="service-capability-list">
              {service.capabilities.map((item, index) => (
                <div className="service-capability-item" key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <TextAnimate as="p" animation="fadeIn" by="text" delay={index * 0.05} duration={0.55}>
                    {item}
                  </TextAnimate>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-application-layout">
            <div className="service-application-column">
              <SectionHeading
                eyebrow="Use cases"
                title="Where this service fits best"
                description="Typical situations where the engagement adds the most value and helps teams move with more confidence."
                animated
              />
              <div className="service-editorial-list">
                {service.useCases.map((item, index) => (
                  <div className="service-editorial-item" key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <TextAnimate as="p" animation="slideUp" by="word" duration={0.5}>
                      {item}
                    </TextAnimate>
                  </div>
                ))}
              </div>
            </div>

            <div className="service-application-column">
              <SectionHeading
                eyebrow="Deliverables"
                title="What the engagement can leave behind"
                description="Practical outputs that help decision-makers, operators, and implementation teams keep moving."
                animated
              />
              <div className="service-editorial-list">
                {service.deliverables.map((item, index) => (
                  <div className="service-editorial-item" key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <TextAnimate as="p" animation="slideUp" by="word" duration={0.5}>
                      {item}
                    </TextAnimate>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-results-layout">
            <div className="service-results-copy">
              <SectionHeading
                eyebrow="Expected outcomes"
                title="Designed to leave the team with something clearer, stronger, and usable."
                description="The result should not feel like advice on paper only. It should improve the next decision, the next release, or the next operating step."
                animated
              />
            </div>

            <div className="service-outcome-grid">
              {service.outcomes.map((item, index) => (
                <div className="service-outcome-panel" key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <TextAnimate as="p" animation="fadeIn" by="text" delay={index * 0.06} duration={0.55}>
                    {item}
                  </TextAnimate>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-process-band">
            <div className="service-process-copy">
              <SectionHeading
                eyebrow="Process"
                title="A delivery motion built to stay structured without becoming heavy."
                description="Each engagement follows a simple progression so scope, execution, and handover stay easier to manage."
                animated
              />
            </div>

            <div className="service-process-track">
              {service.process.map((item, index) => (
                <div className="service-process-node" key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <TextAnimate as="h3" animation="slideUp" by="text" duration={0.45}>
                      {item}
                    </TextAnimate>
                    <TextAnimate as="p" animation="fadeIn" by="text" delay={0.08} duration={0.55}>
                      {processDescriptions[item] ?? service.deliverables[index % service.deliverables.length]}
                    </TextAnimate>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-cta-panel service-cta-panel-full">
            <TextAnimate as="h2" animation="scaleUp" by="text" duration={0.58}>
              {service.cta}
            </TextAnimate>
            <div className="service-cta-actions">
              <TextAnimate as="p" animation="fadeIn" by="text" delay={0.14} duration={0.7}>
                Let&apos;s shape the requirement into a clearer plan, stronger technical direction,
                and a delivery experience that feels professional from day one.
              </TextAnimate>
              <div className="button-row">
                <Link className="button" href="/contact">
                  Contact NTCD
                </Link>
                <Link className="button-secondary" href="/services">
                  View all services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
