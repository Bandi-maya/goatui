"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";
import { assignRef } from "../lib/use-in-view-once";

export interface ScrollFillTextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Paragraph whose words fill with colour on scroll. */
  text?: string;
}

/** Words fill with colour as the reader scrolls through the paragraph. */
const ScrollFillText = React.forwardRef<HTMLParagraphElement, ScrollFillTextProps>(
  ({
    text = "Scroll, and the words wake up one by one. Every section earns its colour as the reader reaches it, so long copy never sits flat on the screen.",
    className,
    ...props
  }, ref) => {
    const words = text.split(" ");
    const innerRef = useRef<HTMLParagraphElement | null>(null);
    const [filled, setFilled] = useState(0);
    useEffect(() => {
      const onScroll = () => {
        const el = innerRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const p = Math.min(Math.max((vh * 0.8 - r.top) / (vh * 0.45), 0), 1);
        setFilled(Math.round(p * words.length));
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [text]);
    return (
      <p
        ref={(el) => {
          innerRef.current = el;
          assignRef(ref, el);
        }}
        className={cn(
          "m-0 max-w-[34rem] text-[clamp(1.15rem,2.6vw,1.6rem)] font-semibold leading-[1.45] tracking-[-0.01em]",
          className
        )}
        {...props}
      >
        {words.map((w, i) => (
          <span
            key={i}
            className={cn("transition-colors duration-[250ms]", i < filled ? "text-foreground" : "text-muted-foreground/35")}
          >
            {w}{" "}
          </span>
        ))}
      </p>
    );
  }
);
ScrollFillText.displayName = "ScrollFillText";

export { ScrollFillText };
