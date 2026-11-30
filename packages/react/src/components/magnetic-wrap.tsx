"use client";
import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "../lib/utils";

export interface MagneticWrapProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  /** Pull strength, 0 to 1. Fraction of the pointer offset the child follows. */
  strength?: number;
  disabled?: boolean;
}

/** Child leans toward the pointer while it hovers, then springs back. */
const MagneticWrap = React.forwardRef<HTMLDivElement, MagneticWrapProps>(
  ({ strength = 0.3, disabled = false, className, children, onPointerMove, onPointerLeave, ...props }, ref) => {
    const reduce = useReducedMotion();
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 220, damping: 18 });
    const sy = useSpring(y, { stiffness: 220, damping: 18 });
    const off = disabled || reduce;
    return (
      <motion.div
        ref={ref}
        className={cn("inline-block", className)}
        style={{ x: sx, y: sy }}
        onPointerMove={(e) => {
          onPointerMove?.(e);
          if (off) return;
          const r = e.currentTarget.getBoundingClientRect();
          x.set((e.clientX - (r.left + r.width / 2)) * strength);
          y.set((e.clientY - (r.top + r.height / 2)) * strength);
        }}
        onPointerLeave={(e) => {
          onPointerLeave?.(e);
          x.set(0);
          y.set(0);
        }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
MagneticWrap.displayName = "MagneticWrap";
export { MagneticWrap };
