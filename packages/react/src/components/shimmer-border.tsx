"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ShimmerBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Seconds per sheen pass. */
  duration?: number;
  children?: React.ReactNode;
}

/** A gradient border with a sheen that sweeps across it. */
const ShimmerBorder = React.forwardRef<HTMLDivElement, ShimmerBorderProps>(
  ({ duration = 2.6, className, children, ...props }, ref) => {
    const reduce = useReducedMotion();
    return (
      <div
        ref={ref}
        className={cn("relative overflow-hidden rounded-xl p-px", className)}
        style={{
          background:
            "hsl(var(--border))",
        }}
        {...props}
      >
        <motion.span
          aria-hidden="true"
          className="absolute inset-y-0 w-1/3"
          style={{ background: "hsl(var(--foreground) / 0.18)" }}
          animate={reduce ? {} : { x: ["-150%", "350%"] }}
          transition={reduce ? undefined : { duration, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
        />
        <div className="relative rounded-[11px] bg-card">{children}</div>
      </div>
    );
  }
);
ShimmerBorder.displayName = "ShimmerBorder";

export { ShimmerBorder };
