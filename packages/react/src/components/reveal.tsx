"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

export interface RevealProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  direction?: RevealDirection;
  /** Travel distance in px. */
  distance?: number;
  /** Seconds. */
  delay?: number;
  duration?: number;
  /** Reveal once, or hide again when scrolled out. */
  once?: boolean;
  /** How much of the element must be visible, 0 to 1. */
  amount?: number;
}

const offset = (d: RevealDirection, n: number) => ({ x: d === "left" ? n : d === "right" ? -n : 0, y: d === "up" ? n : d === "down" ? -n : 0 });

/** Fades and slides its content in when it scrolls into view. With reduced motion it shows immediately. */
const Reveal = React.forwardRef<HTMLDivElement, RevealProps>(({ direction = "up", distance = 24, delay = 0, duration = 0.5, once = true, amount = 0.2, className, children, ...props }, ref) => {
  const local = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => local.current as HTMLDivElement);
  const reduce = useReducedMotion();
  const seen = useInView(local, { once, amount });
  const shown = reduce || seen;
  const o = offset(direction, distance);
  return (
    <motion.div
      ref={local}
      data-revealed={shown}
      initial={reduce ? false : { opacity: 0, ...o }}
      animate={shown ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...o }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
});
Reveal.displayName = "Reveal";

export interface RevealGroupProps extends Omit<RevealProps, "delay"> {
  /** Seconds between each child. */
  stagger?: number;
}

/** Reveals each direct child in turn. */
function RevealGroup({ stagger = 0.08, children, className, ...rest }: RevealGroupProps) {
  return (
    <div className={className}>
      {React.Children.toArray(children).map((c, i) => (
        <Reveal key={i} delay={i * stagger} {...rest}>
          {c}
        </Reveal>
      ))}
    </div>
  );
}

export { Reveal, RevealGroup };
