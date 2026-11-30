"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface MorphCheckmarkProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Draw the circle and check. False renders an empty ring. */
  show?: boolean;
  /** Diameter in px. */
  size?: number;
  /** Accessible announcement when shown. */
  label?: string;
}

/** A ring that draws itself and morphs a checkmark into place. */
const MorphCheckmark = React.forwardRef<HTMLDivElement, MorphCheckmarkProps>(
  ({ show = true, size = 56, label = "Success", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const draw = (delay: number) =>
      reduce
        ? { initial: { pathLength: 1 }, animate: { pathLength: show ? 1 : 0 } }
        : { initial: { pathLength: 0 }, animate: { pathLength: show ? 1 : 0 }, transition: { duration: 0.45, delay, ease: "easeOut" as const } };
    return (
      <div
        ref={ref}
        role="status"
        aria-label={show ? label : undefined}
        className={cn("grid place-items-center", className)}
        {...props}
      >
        <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true">
          <motion.circle
            cx="28" cy="28" r="24" fill="none"
            stroke="hsl(var(--primary))" strokeWidth="4" strokeLinecap="round"
            {...draw(0)}
          />
          <motion.path
            d="M17 29.5l7.5 7.5L39.5 21" fill="none"
            stroke="hsl(var(--primary))" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"
            {...draw(reduce ? 0 : 0.35)}
          />
        </svg>
      </div>
    );
  }
);
MorphCheckmark.displayName = "MorphCheckmark";

export { MorphCheckmark };
