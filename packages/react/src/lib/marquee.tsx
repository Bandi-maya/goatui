"use client";

import * as React from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "framer-motion";
import { cn } from "./utils";

export interface MarqueeTrackProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Scroll speed in px/s. Default 48. */
  speed?: number;
  /** Scroll right-to-left instead. */
  reverse?: boolean;
  /** Ease to a stop while hovered. Default true. */
  pauseOnHover?: boolean;
  playing?: boolean;
  /** Fade the left and right edges. */
  fade?: boolean;
  children?: React.ReactNode;
}

/**
 * Internal looping track shared by the marquee components. Duplicates its
 * children once for a seamless wrap; under reduced motion it becomes a plain
 * horizontally scrollable row.
 */
export function MarqueeTrack({ speed = 48, reverse = false, pauseOnHover = true, playing = true, fade = false, className, children, ...props }: MarqueeTrackProps) {
  const reduce = useReducedMotion();
  const set = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const vel = React.useRef(1);
  const hover = React.useRef(false);
  useAnimationFrame((_, dt) => {
    if (reduce) return;
    const W = set.current?.offsetWidth ?? 0;
    if (!W) return;
    const target = !playing || (pauseOnHover && hover.current) ? 0 : 1;
    vel.current += (target - vel.current) * Math.min(1, dt / 220);
    let nx = x.get() + (reverse ? 1 : -1) * speed * vel.current * (dt / 1000);
    if (nx <= -W) nx += W;
    if (nx > 0) nx -= W;
    x.set(nx);
  });
  return (
    <div
      className={cn(
        "overflow-hidden",
        reduce && "overflow-x-auto",
        fade && "[mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]",
        className
      )}
      onPointerEnter={() => (hover.current = true)}
      onPointerLeave={() => (hover.current = false)}
      {...props}
    >
      <motion.div className="flex w-max" style={{ x }}>
        <div ref={set} className="flex shrink-0 items-stretch">
          {children}
        </div>
        <div aria-hidden="true" className="flex shrink-0 items-stretch">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
