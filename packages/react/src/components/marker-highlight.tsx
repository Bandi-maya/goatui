"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface MarkerHighlightProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text the marker sweeps behind. */
  text: string;
  /** Seconds the marker takes to draw. */
  duration?: number;
  /** Delay before the draw starts, in seconds. */
  delay?: number;
  /** Marker color (any CSS color). Default is a warm amber, never purple. */
  color?: string;
}

/** A highlighter stroke draws itself behind the text when it enters view. */
const MarkerHighlight = React.forwardRef<HTMLSpanElement, MarkerHighlightProps>(
  ({ text, duration = 0.7, delay = 0, color = "hsl(38 92% 55% / 0.4)", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLSpanElement>(null);
    const inView = useInView(innerRef, { once: true, margin: "-10% 0px" });
    return (
      <span ref={ref} className={cn("inline-block", className)} {...props}>
        <span ref={innerRef} className="relative inline-block" aria-label={text}>
          <motion.span
            aria-hidden="true"
            className="absolute -inset-x-1 inset-y-0 origin-left rounded-sm"
            style={{ backgroundColor: color }}
            initial={reduce ? false : { scaleX: 0 }}
            animate={inView || reduce ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: reduce ? 0 : duration, delay, ease: "easeOut" }}
          />
          <span aria-hidden="true" className="relative">
            {text}
          </span>
        </span>
      </span>
    );
  }
);
MarkerHighlight.displayName = "MarkerHighlight";

export { MarkerHighlight };
