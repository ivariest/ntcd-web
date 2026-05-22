"use client";

import {
  createElement,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";

type TextAnimateProps = {
  children: string;
  as?: ElementType;
  animation?: "blurInUp" | "blurIn" | "slideUp" | "scaleUp" | "fadeIn";
  by?: "text" | "word" | "character" | "line";
  className?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
  startOnView?: boolean;
};

export function TextAnimate({
  children,
  as = "p",
  animation = "fadeIn",
  by = "word",
  className,
  delay = 0,
  duration = 0.5,
  once = true,
  startOnView = true
}: TextAnimateProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(!startOnView);

  const segments = useMemo(() => {
    if (by === "text") {
      return [children];
    }

    if (by === "line") {
      return children.split("\n").filter(Boolean);
    }

    if (by === "character") {
      return Array.from(children);
    }

    return children.split(" ");
  }, [by, children]);

  useEffect(() => {
    const node = ref.current;

    if (!node || !startOnView) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);

          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setVisible(false);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.18 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [once, startOnView]);

  return createElement(
    as,
    {
      ref,
      className: ["text-animate", `text-animate-${animation}`, visible ? "is-visible" : "", className]
        .filter(Boolean)
        .join(" "),
      "aria-label": children
    },
    segments.map((segment, index) => {
      const isSpace = by === "character" && segment === " ";

      return (
        <span
          aria-hidden="true"
          className="text-animate-segment"
          key={`${segment}-${index}`}
          style={
            {
              "--segment-index": index,
              "--text-delay": `${delay}s`,
              "--text-duration": `${duration}s`
            } as CSSProperties
          }
        >
          {isSpace ? "\u00a0" : segment}
          {by === "word" && index < segments.length - 1 ? "\u00a0" : null}
        </span>
      );
    })
  ) as ReactNode;
}
