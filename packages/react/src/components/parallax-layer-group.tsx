"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

export interface ParallaxLayer {
  /** Layer content. */
  content: React.ReactNode;
  /** Drift in px across the scroll span; negative drifts up. Default staggers -40/-100/-180. */
  drift?: number;
  className?: string;
}

export interface ParallaxLayerGroupProps extends React.HTMLAttributes<HTMLElement> {
  /** Layers drifting at different rates inside a scrollable frame. */
  layers: readonly ParallaxLayer[];
  /** Frame height class override. */
  frameClassName?: string;
  /** Scroll span inside the frame (vh-like, percent of frame). */
  spanPercent?: number;
}

/** Layers drift at different rates as the frame scrolls. */
const ParallaxLayerGroup = React.forwardRef<HTMLElement, ParallaxLayerGroupProps>(
  ({ layers, frameClassName, spanPercent = 220, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const scRef = React.useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ container: scRef });
    const drifts = [-40, -100, -180];
    const y0 = useTransform(scrollYProgress, [0, 1], [0, layers[0]?.drift ?? drifts[0]]);
    const y1 = useTransform(scrollYProgress, [0, 1], [0, layers[1]?.drift ?? drifts[1]]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, layers[2]?.drift ?? drifts[2]]);
    const ys = [y0, y1, y2];

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-md select-none", className)}
        role="region"
        aria-roledescription="parallax"
        aria-label={props["aria-label"] ?? "Parallax layers"}
        {...props}
      >
        <div
          ref={scRef}
          className={cn("relative h-64 overflow-y-auto rounded-md border border-border bg-muted/30 shadow-sm", frameClassName)}
        >
          <div className="sticky top-0 h-64">
            {layers.map((l, i) => (
              <motion.div
                key={i}
                style={reduce ? undefined : { y: ys[Math.min(i, 2)] }}
                className={cn("absolute inset-0", l.className)}
              >
                {l.content}
              </motion.div>
            ))}
          </div>
          <div style={{ height: `${spanPercent}%` }} aria-hidden />
        </div>
      </section>
    );
  }
);
ParallaxLayerGroup.displayName = "ParallaxLayerGroup";

export { ParallaxLayerGroup };
