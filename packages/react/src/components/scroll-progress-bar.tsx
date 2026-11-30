"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollProgressBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Edge the bar sits on. */
  position?: "top" | "bottom";
  /** Bar thickness in px. */
  thickness?: number;
}

/** A page scroll progress bar. Transform-only updates, so it never triggers layout. */
const ScrollProgressBar = React.forwardRef<HTMLDivElement, ScrollProgressBarProps>(
  ({ position = "top", thickness = 3, className, style, ...props }, ref) => {
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, mass: 0.4 });
    return (
      <motion.div
        ref={ref}
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn(
          "fixed left-0 right-0 z-50 origin-left bg-primary",
          position === "top" ? "top-0" : "bottom-0",
          className
        )}
        style={{ height: thickness, scaleX: reduce ? scrollYProgress : scaleX, ...style }}
        {...(props as object)}
      />
    );
  }
);
ScrollProgressBar.displayName = "ScrollProgressBar";

export { ScrollProgressBar };
