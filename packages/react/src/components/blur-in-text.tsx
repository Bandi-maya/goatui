"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface BlurInTextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Text; words sharpen out of a blur when the block enters view. */
  text: string;
  /** Stagger between words in seconds. */
  stagger?: number;
  /** Starting blur radius in px. */
  blur?: number;
  /** Replay each time it enters view instead of once. */
  replay?: boolean;
}

/** Words blur into focus one after another as the block scrolls into view. */
const BlurInText = React.forwardRef<HTMLParagraphElement, BlurInTextProps>(
  ({ text, stagger = 0.05, blur = 8, replay = false, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLSpanElement>(null);
    const inView = useInView(innerRef, { once: !replay, margin: "-10% 0px" });
    const words = React.useMemo(() => text.split(" "), [text]);
    return (
      <p ref={ref} className={cn("text-base leading-relaxed text-foreground", className)} {...props}>
        <span ref={innerRef} aria-label={text}>
          {words.map((w, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="inline-block"
              initial={reduce ? false : { opacity: 0, filter: `blur(${blur}px)` }}
              animate={
                inView
                  ? { opacity: 1, filter: "blur(0px)" }
                  : reduce
                    ? {}
                    : { opacity: 0, filter: `blur(${blur}px)` }
              }
              transition={{ duration: 0.4, delay: reduce ? 0 : i * stagger, ease: "easeOut" }}
            >
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          ))}
        </span>
      </p>
    );
  }
);
BlurInText.displayName = "BlurInText";

export { BlurInText };
