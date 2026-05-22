"use client";

import { useEffect } from "react";

const magicCardSelector = [
  ".service-card",
  ".card",
  ".visual-card",
  ".process-card",
  ".why-card",
  ".why-proof",
  ".quote-panel",
  ".home-cta-panel"
].join(",");

export function MagicCardController() {
  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const card = target.closest<HTMLElement>(magicCardSelector);

      if (!card) {
        return;
      }

      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return null;
}
