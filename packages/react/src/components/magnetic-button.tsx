"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button label. */
  children: React.ReactNode;
  /** Pull strength, 0-1. */
  strength?: number;
  /** Token variant. */
  variant?: "primary" | "outline";
}

/** A button that leans toward the pointer and settles back with a spring. */
const MagneticButton = React.forwardRef<HTMLButtonElement, MagneticButtonProps>(
  ({ children, strength = 0.25, variant = "primary", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [offset, setOffset] = React.useState({ x: 0, y: 0 });

    return (
      <motion.button
        ref={ref}
        type="button"
        className={cn(
          "rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
          variant === "primary"
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "border border-border bg-card text-foreground hover:bg-muted",
          className
        )}
        onPointerMove={(e) => {
          if (reduce) return;
          const r = e.currentTarget.getBoundingClientRect();
          setOffset({
            x: (e.clientX - (r.left + r.width / 2)) * strength,
            y: (e.clientY - (r.top + r.height / 2)) * strength,
          });
        }}
        onPointerLeave={() => setOffset({ x: 0, y: 0 })}
        animate={{ x: offset.x, y: offset.y }}
        transition={{ type: "spring", stiffness: 220, damping: 16, mass: 0.6 }}
        {...(props as object)}
      >
        {children}
      </motion.button>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

export { MagneticButton };
