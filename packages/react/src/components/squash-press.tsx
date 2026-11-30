"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SquashPressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Squash strength, 0 to 1. */
  intensity?: number;
  children: React.ReactNode;
}

/** Gives any child a haptic-style squash while pressed and a springy release. */
const SquashPress = React.forwardRef<HTMLDivElement, SquashPressProps>(
  ({ intensity = 1, className, children, onPointerDown, onPointerUp, onPointerLeave, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [pressed, setPressed] = React.useState(false);
    const sx = 1 + 0.04 * intensity;
    const sy = 1 - 0.08 * intensity;
    return (
      <motion.div
        ref={ref}
        className={cn("inline-block", className)}
        animate={reduce ? {} : pressed ? { scaleX: sx, scaleY: sy } : { scaleX: 1, scaleY: 1 }}
        transition={pressed ? { duration: 0.09 } : { type: "spring", stiffness: 500, damping: 22 }}
        onPointerDown={(e) => {
          onPointerDown?.(e);
          setPressed(true);
        }}
        onPointerUp={(e) => {
          onPointerUp?.(e);
          setPressed(false);
        }}
        onPointerLeave={(e) => {
          onPointerLeave?.(e);
          setPressed(false);
        }}
        {...(props as object)}
      >
        {children}
      </motion.div>
    );
  }
);
SquashPress.displayName = "SquashPress";

export { SquashPress };
