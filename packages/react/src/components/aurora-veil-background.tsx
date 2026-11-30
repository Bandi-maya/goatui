"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface AuroraVeilBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Seconds for the slowest drift; the other two bands scale from it. */
  duration?: number;
}

/** Layered aurora light built from primary, sky and emerald - never purple. Fills its parent (make it relative). */
const AuroraVeilBackground = React.forwardRef<HTMLDivElement, AuroraVeilBackgroundProps>(
  ({ duration = 20, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const drift = (x: string, y: string, s: number, d: number, delay = 0) =>
      reduce
        ? {}
        : {
            animate: { x: ["0%", x], y: ["0%", y], scale: [1, s] },
            transition: { duration: d, repeat: Infinity, repeatType: "mirror" as const, ease: "easeInOut" as const, delay },
          };
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn("pointer-events-none absolute -inset-[30%] opacity-85 blur-3xl", className)}
        {...props}
      >
        <motion.span
          className="absolute left-[6%] top-[10%] h-[46%] w-[46%] rounded-full bg-primary/50"
          {...drift("24%", "18%", 1.15, duration * 0.7)}
        />
        <motion.span
          className="absolute right-[8%] top-[22%] h-[46%] w-[46%] rounded-full"
          style={{ background: "hsl(199 89% 60% / 0.45)" }}
          {...drift("-20%", "26%", 0.9, duration * 0.85)}
        />
        <motion.span
          className="absolute bottom-[4%] left-[30%] h-[46%] w-[46%] rounded-full"
          style={{ background: "hsl(160 84% 45% / 0.35)" }}
          {...drift("14%", "-22%", 1.2, duration)}
        />
      </div>
    );
  }
);
AuroraVeilBackground.displayName = "AuroraVeilBackground";

export { AuroraVeilBackground };
