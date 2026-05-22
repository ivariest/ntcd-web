import Link from "next/link";
import Image from "next/image";
import { TextAnimate } from "@/components/text-animate";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  imageSrc?: string;
  variant?: "home" | "image";
};

export function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  imageSrc = "/hero-studio.png",
  variant = "home"
}: PageHeroProps) {
  return (
    <section className={variant === "image" ? "page-hero service-hero image-hero" : "page-hero home-hero"}>
      {variant === "image" ? (
        <>
          <Image
            className="hero-image"
            src={imageSrc}
            alt=""
            fill
            priority
            quality={76}
            sizes="100vw"
          />
          <div className="hero-scrim" />
        </>
      ) : null}

      <div className="container">
        <div className="hero-layout">
          <div className="hero-copy">
            <TextAnimate as="span" animation="blurIn" by="text" className="eyebrow" delay={0.05}>
              {eyebrow}
            </TextAnimate>
            {variant === "home" ? (
              <TextAnimate as="h1" animation="blurInUp" by="word" className="animated-title" delay={0.08} duration={0.7}>
                {title}
              </TextAnimate>
            ) : (
              <h1>{title}</h1>
            )}
            {variant === "home" ? (
              <TextAnimate as="p" animation="fadeIn" by="text" delay={0.42} duration={0.7}>
                {description}
              </TextAnimate>
            ) : (
              <p>{description}</p>
            )}
            {(primaryCta || secondaryCta) && (
              <div className="button-row">
                {primaryCta ? (
                  <Link className="button" href={primaryCta.href}>
                    {primaryCta.label}
                  </Link>
                ) : null}
                {secondaryCta ? (
                  <Link className="button-secondary" href={secondaryCta.href}>
                    {secondaryCta.label}
                  </Link>
                ) : null}
              </div>
            )}
          </div>

          {variant === "home" ? (
            <div className="hero-visual technology-visual" aria-hidden="true">
              <Image
                className="technology-illustration"
                src="/hero-technology-illustration-cutout.png"
                alt=""
                fill
                priority
                quality={78}
                sizes="(max-width: 920px) 100vw, 560px"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
