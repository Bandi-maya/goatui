"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollProgressBarPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  /** Track this scroll container instead of the page. */
  container?: React.RefObject<HTMLElement | null>;
  position?: "top" | "bottom";
  /** Bar thickness in px. */
  thickness?: number;
  /** "fixed" pins to the viewport, "absolute" pins to the nearest positioned parent. */
  placement?: "fixed" | "absolute";
}

/** A thin bar that fills as the page or a container scrolls. Decorative, hidden from assistive tech. */
const ScrollProgressBarWorker = React.forwardRef<HTMLDivElement, ScrollProgressBarPropsWorker>(({ container, position = "top", thickness = 3, placement = "fixed", className, style, ...props }, ref) => {
  const { scrollYProgress } = useScroll(container ? { container } : undefined);
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 24, restDelta: 0.001 });
  return (
    <motion.div
      ref={ref}
      aria-hidden
      data-position={position}
      style={{ scaleX, height: thickness, transformOrigin: "0% 50%", ...style }}
      className={cn("inset-x-0 z-50 bg-primary", placement, position === "top" ? "top-0" : "bottom-0", className)}
      {...props}
    />
  );
});
ScrollProgressBarWorker.displayName = "ScrollProgressBarWorker";
export { ScrollProgressBarWorker };
