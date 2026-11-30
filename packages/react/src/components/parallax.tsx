"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

export interface ParallaxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  /** Total travel in px while the element crosses the viewport. Negative moves against the scroll. */
  distance?: number;
  /** Scroll container to track. Defaults to the page. */
  container?: React.RefObject<HTMLElement | null>;
}

/** Moves its content at a different speed than the page. Use different distances on layers to create depth. */
const Parallax = React.forwardRef<HTMLDivElement, ParallaxProps>(({ distance = 80, container, className, style, children, ...props }, ref) => {
  const local = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => local.current as HTMLDivElement);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: local, container, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance / 2, distance / 2]);
  return (
    <motion.div ref={local} data-parallax={distance} style={{ y: reduce ? 0 : y, ...style }} className={cn(className)} {...props}>
      {children}
    </motion.div>
  );
});
Parallax.displayName = "Parallax";
export { Parallax };
