"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { cn } from "../lib/utils";

export interface VelocitySkewSectionProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onDragEnter" | "onDragLeave" | "onDrop" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration" | "onTransitionEnd"> {
  /** Max skew in degrees at full velocity. */
  maxSkew?: number;
  /** Content that leans with scroll speed. */
  children: React.ReactNode;
}

/** Content leans with scroll velocity and settles back upright when the page rests. */
const VelocitySkewSection = React.forwardRef<HTMLDivElement, VelocitySkewSectionProps>(
  ({ maxSkew = 4, children, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const { scrollY } = useScroll();
    const velocity = useVelocity(scrollY);
    const smooth = useSpring(velocity, { stiffness: 120, damping: 30 });
    const skewY = useTransform(smooth, [-2000, 2000], [maxSkew, -maxSkew]);
    return (
      <motion.div
        ref={ref}
        className={cn(className)}
        style={reduce ? undefined : { skewY }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
VelocitySkewSection.displayName = "VelocitySkewSection";

export { VelocitySkewSection };
