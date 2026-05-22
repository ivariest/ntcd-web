import { TextAnimate } from "@/components/text-animate";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  animated?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  animated = false
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      {eyebrow ? (
        animated ? (
          <TextAnimate as="span" animation="blurIn" by="text" className="eyebrow">
            {eyebrow}
          </TextAnimate>
        ) : (
          <span className="eyebrow">{eyebrow}</span>
        )
      ) : null}
      {animated ? (
        <TextAnimate as="h2" animation="slideUp" by="word" duration={0.58}>
          {title}
        </TextAnimate>
      ) : (
        <h2>{title}</h2>
      )}
      {description ? (
        animated ? (
          <TextAnimate as="p" animation="fadeIn" by="text" delay={0.16} duration={0.7}>
            {description}
          </TextAnimate>
        ) : (
          <p>{description}</p>
        )
      ) : null}
    </div>
  );
}
