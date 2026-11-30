"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollDrawPathProps extends React.HTMLAttributes<HTMLDivElement> {
  /** SVG path data drawn as the wrapper scrolls through. */
  d: string;
  /** SVG viewBox. */
  viewBox?: string;
  /** Stroke width in px. */
  strokeWidth?: number;
  /** Tall scroll space driving the draw, in vh. */
  trackHeightVh?: number;
  /** Accessible label for the drawing. */
  ariaLabel?: string;
}

/** An SVG path draws itself in step with scroll progress through a tall wrapper. */
const ScrollDrawPath = React.forwardRef<HTMLDivElement, ScrollDrawPathProps>(
  ({ d, viewBox = "0 0 100 400", strokeWidth = 2, trackHeightVh = 200, ariaLabel = "Decorative path", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const trackRef = React.useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start end", "end start"] });
    return (
      <div ref={ref} className={cn("relative", className)} {...props}>
        <div ref={trackRef} style={{ height: reduce ? "auto" : `${trackHeightVh}vh` }} role="img" aria-label={ariaLabel}>
          <svg viewBox={viewBox} className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <motion.path
              d={d}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              className="text-muted-foreground"
              style={{ pathLength: reduce ? 1 : scrollYProgress }}
            />
          </svg>
        </div>
      </div>
    );
  }
);
ScrollDrawPath.displayName = "ScrollDrawPath";

export { ScrollDrawPath };
