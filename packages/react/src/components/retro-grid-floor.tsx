"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface RetroGridFloorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Floor height as a CSS length. */
  height?: string;
  /** Cell size in px. */
  cellSize?: number;
  /** Seconds per roll cycle. */
  duration?: number;
}

/** A perspective grid floor that scrolls toward the viewer. Sits at the bottom of its parent (make it relative). */
const RetroGridFloor = React.forwardRef<HTMLDivElement, RetroGridFloorProps>(
  ({ height = "52%", cellSize = 44, duration = 3.2, className, style, ...props }, ref) => {
    const reduce = useReducedMotion();
    const grid =
      "linear-gradient(to right, hsl(var(--primary) / 0.3) 1.5px, transparent 1.5px), linear-gradient(to bottom, hsl(var(--primary) / 0.3) 1.5px, transparent 1.5px)";
    return (
      <motion.div
        ref={ref}
        aria-hidden="true"
        className={cn("pointer-events-none absolute -bottom-1 left-[-25%] right-[-25%]", className)}
        style={{
          height,
          backgroundImage: grid,
          backgroundSize: `${cellSize}px ${cellSize}px`,
          transform: "perspective(320px) rotateX(62deg)",
          transformOrigin: "50% 0",
          ...style,
        }}
        animate={reduce ? {} : { backgroundPosition: [`0px 0px, 0px 0px`, `0px ${cellSize}px, 0px ${cellSize}px`] }}
        transition={reduce ? undefined : { duration, repeat: Infinity, ease: "linear" }}
        {...(props as object)}
      />
    );
  }
);
RetroGridFloor.displayName = "RetroGridFloor";

export { RetroGridFloor };
