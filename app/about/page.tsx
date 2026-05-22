import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { TextAnimate } from "@/components/text-animate";

const values = [
  {
    title: "Clarity before execution",
    text: "We help teams define scope, priorities, and technical direction before development or implementation begins."
  },
  {
    title: "Security-aware delivery",
    text: "Software, cloud, and infrastructure work should be designed with access, resilience, and risk in mind from the start."
  },
  {
    title: "Practical engineering",
    text: "We focus on systems that can be launched, maintained, and improved without adding unnecessary complexity."
  },
  {
    title: "Capability growth",
    text: "Through Cyber Academy, NTCD also supports learning paths that help teams and professionals build stronger cyber readiness."
  }
];

export default function AboutPage() {
  return (
    <div className="page-body">
      <PageHero
        eyebrow="About NTCD"
        title="A technology partner for build, cloud, and cyber readiness."
        description="NTCD helps organizations shape digital products, infrastructure, security, and cyber learning into clearer execution."
        primaryCta={{ href: "/contact", label: "Talk to us" }}
        secondaryCta={{ href: "/services", label: "See services" }}
      />

      <section className="section about-story-section">
        <div className="container">
          <div className="about-story-layout">
            <div className="about-story-kicker">
              <TextAnimate as="span" animation="blurIn" by="text" className="eyebrow">
                Why choose NTCD?
              </TextAnimate>
            </div>

            <div className="about-story-copy">
              <TextAnimate as="h2" animation="slideUp" by="word" duration={0.58}>
                Built for companies that need technology to feel clearer, safer, and easier to operate.
              </TextAnimate>
              <div className="about-story-text">
                <p>
                  NTCD was formed around a practical belief: technology projects
                  should not stop at looking modern. They need a clear business
                  purpose, a reliable technical foundation, and enough security
                  thinking to support real operations after launch.
                </p>
                <p>
                  Many organizations are now expected to move faster across
                  software, cloud, infrastructure, and cyber readiness at the same
                  time. That creates pressure for teams that do not only need
                  ideas, but also structured execution and technical ownership.
                </p>
                <p>
                  NTCD exists for that moment. We help shape requirements into
                  delivery plans, build digital platforms with reusable foundations,
                  support infrastructure decisions, and strengthen cyber awareness
                  through practical training.
                </p>
                <p>
                  The standard is simple: every engagement should make the next
                  decision clearer, the implementation more dependable, and the
                  organization better prepared for what comes next.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-values-layout">
            <SectionHeading
              eyebrow="Our value"
              title="How NTCD creates value across every engagement."
              description="The same working principles apply whether the project is a company profile, web application, cloud roadmap, security program, or cyber academy initiative."
              animated
            />

            <div className="about-value-list">
              {values.map((item, index) => (
                <article className="about-value-item" key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <TextAnimate as="h3" animation="slideUp" by="word" duration={0.45}>
                      {item.title}
                    </TextAnimate>
                    <TextAnimate as="p" animation="fadeIn" by="text" delay={0.08} duration={0.55}>
                      {item.text}
                    </TextAnimate>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
