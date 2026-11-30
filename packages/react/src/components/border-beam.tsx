"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface BorderBeamProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Seconds per revolution. */
  duration?: number;
  children?: React.ReactNode;
}

/** A beam of light travels around the border of the wrapped content. */
const BorderBeam = React.forwardRef<HTMLDivElement, BorderBeamProps>(
  ({ duration = 6, className, children, ...props }, ref) => {
    const reduce = useReducedMotion();
    return (
      <div ref={ref} className={cn("relative overflow-hidden rounded-xl p-px", className)} {...props}>
        <motion.span
          aria-hidden="true"
          className="absolute -inset-[100%]"
          style={{
            background:
              "hsl(var(--primary) / 0.9)",
          }}
          animate={reduce ? {} : { rotate: 360 }}
          transition={reduce ? undefined : { duration, repeat: Infinity, ease: "linear" }}
        />
        <div className="relative rounded-[11px] bg-card">{children}</div>
      </div>
    );
  }
);
BorderBeam.displayName = "BorderBeam";

export { BorderBeam };
