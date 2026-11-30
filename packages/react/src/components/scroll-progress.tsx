"use client";
import * as React from "react";
import { useScroll, useSpring, motion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollProgressProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  /** Element whose scroll to track. Defaults to the page. */
  target?: React.RefObject<HTMLElement | null>;
  position?: "top" | "bottom";
  /** Bar thickness in px. */
  thickness?: number;
  /** Pin to the viewport. Turn off to place it inside a container. */
  fixed?: boolean;
}

/** Thin bar that fills as the page, or a given container, scrolls. */
const ScrollProgress = React.forwardRef<HTMLDivElement, ScrollProgressProps>(
  ({ target, position = "top", thickness = 3, fixed = true, className, ...props }, ref) => {
    const { scrollYProgress } = useScroll(target ? { container: target as React.RefObject<HTMLElement> } : undefined);
    const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });
    return (
      <motion.div
        ref={ref}
        role="progressbar"
        aria-label="Scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn(fixed ? "fixed inset-x-0 z-50" : "absolute inset-x-0", position === "top" ? "top-0" : "bottom-0", "origin-left bg-primary", className)}
        style={{ scaleX, height: thickness }}
        {...props}
      />
    );
  }
);
ScrollProgress.displayName = "ScrollProgress";
export { ScrollProgress };
