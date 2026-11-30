"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "../lib/utils";

export interface NudgeLabelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button label. */
  children: React.ReactNode;
  /** How far the label drifts toward the pointer, in px. */
  strength?: number;
}

/** The button stays put; only its label drifts a few pixels toward the pointer and springs back. */
const NudgeLabelButton = React.forwardRef<HTMLButtonElement, NudgeLabelButtonProps>(
  ({ children, strength = 5, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 260, damping: 20 });
    const sy = useSpring(y, { stiffness: 260, damping: 20 });

    const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
      if (reduce) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width === 0) return;
      x.set(((e.clientX - rect.left) / rect.width - 0.5) * 2 * strength);
      y.set(((e.clientY - rect.top) / rect.height - 0.5) * 2 * strength);
    };
    const reset = () => {
      x.set(0);
      y.set(0);
    };

    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          "rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
        onPointerMove={onPointerMove}
        onPointerLeave={reset}
        {...props}
      >
        <motion.span className="inline-block" style={reduce ? undefined : { x: sx, y: sy }}>
          {children}
        </motion.span>
      </button>
    );
  }
);
NudgeLabelButton.displayName = "NudgeLabelButton";

export { NudgeLabelButton };
