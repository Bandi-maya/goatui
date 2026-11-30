"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollImageSequenceProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Frames stepped through as the wrapper scrolls past. */
  frames: { src: string; alt: string }[];
  /** Tall scroll space driving the scrub, in vh. */
  trackHeightVh?: number;
}

/** A pinned frame steps through still images as you scroll, no canvas involved. */
const ScrollImageSequence = React.forwardRef<HTMLDivElement, ScrollImageSequenceProps>(
  ({ frames, trackHeightVh = 250, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const trackRef = React.useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
    const [frame, setFrame] = React.useState(0);
    useMotionValueEvent(scrollYProgress, "change", (v) => {
      setFrame(Math.min(frames.length - 1, Math.max(0, Math.floor(v * frames.length))));
    });
    const current = reduce ? 0 : frame;
    return (
      <div ref={ref} className={cn("relative", className)} {...props}>
        <div ref={trackRef} style={{ height: reduce ? "auto" : `${trackHeightVh}vh` }}>
          <div className={cn("overflow-hidden rounded-lg", !reduce && "sticky top-0 h-screen")}>
            <motion.img
              key={current}
              src={frames[current]?.src}
              alt={frames[current]?.alt ?? ""}
              className="h-full w-full object-cover"
              initial={false}
            />
            <span className="sr-only" role="status" aria-live="polite">{`Frame ${current + 1} of ${frames.length}`}</span>
          </div>
        </div>
      </div>
    );
  }
);
ScrollImageSequence.displayName = "ScrollImageSequence";

export { ScrollImageSequence };
