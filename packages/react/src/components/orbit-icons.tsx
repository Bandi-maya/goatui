"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface OrbitIconsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Items placed on the ring, evenly spaced. */
  items: React.ReactNode[];
  /** Orbit radius in px. */
  radius?: number;
  /** Seconds per revolution. */
  duration?: number;
  /** Content at the centre of the orbit. */
  center?: React.ReactNode;
}

/** Items orbit a centre point, each staying upright as the ring turns. */
const OrbitIcons = React.forwardRef<HTMLDivElement, OrbitIconsProps>(
  ({ items, radius = 90, duration = 24, center, className, style, ...props }, ref) => {
    const reduce = useReducedMotion();
    const size = radius * 2 + 56;
    return (
      <div
        ref={ref}
        className={cn("relative", className)}
        style={{ width: size, height: size, ...style }}
        {...props}
      >
        {center ? (
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">{center}</div>
        ) : null}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-dashed border-border"
        />
        <motion.div
          className="absolute inset-0"
          animate={reduce ? {} : { rotate: 360 }}
          transition={reduce ? undefined : { duration, repeat: Infinity, ease: "linear" }}
        >
          {items.map((item, i) => {
            const angle = (360 / items.length) * i;
            return (
              <div
                key={i}
                className="absolute left-1/2 top-1/2"
                style={{ transform: `rotate(${angle}deg) translateY(-${radius}px) rotate(-${angle}deg)` }}
              >
                <motion.div
                  animate={reduce ? {} : { rotate: -360 }}
                  transition={reduce ? undefined : { duration, repeat: Infinity, ease: "linear" }}
                >
                  <div className="-translate-x-1/2 -translate-y-1/2">{item}</div>
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>
    );
  }
);
OrbitIcons.displayName = "OrbitIcons";

export { OrbitIcons };
