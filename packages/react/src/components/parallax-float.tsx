"use client";
import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

export interface ParallaxFloatProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  /** Vertical travel in px across the viewport pass. Negative moves against the scroll. */
  speed?: number;
}

/** Child drifts vertically at a different rate than the page scroll. */
const ParallaxFloat = React.forwardRef<HTMLDivElement, ParallaxFloatProps>(({ speed = 60, className, children, ...props }, ref) => {
  const inner = React.useRef<HTMLDivElement | null>(null);
  React.useImperativeHandle(ref, () => inner.current as HTMLDivElement);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: inner, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return (
    <motion.div ref={inner} className={cn("will-change-transform", className)} style={{ y: reduce ? 0 : y }} {...props}>
      {children}
    </motion.div>
  );
});
ParallaxFloat.displayName = "ParallaxFloat";
export { ParallaxFloat };
