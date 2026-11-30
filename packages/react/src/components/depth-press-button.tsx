"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface DepthPressButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button label. */
  children: React.ReactNode;
  /** Resting shadow depth in px; press halves it. */
  depth?: number;
}

/** A raised button that sinks into the page while pressed, its shadow shrinking with it. */
const DepthPressButton = React.forwardRef<HTMLButtonElement, DepthPressButtonProps>(
  ({ children, depth = 5, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [pressed, setPressed] = React.useState(false);
    const d = pressed || reduce ? 0 : depth;
    return (
      <button
        ref={ref}
        type="button"
        data-pressed={pressed}
        className={cn(
          "rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none transition-all duration-100 focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
        style={{
          transform: `translateY(${pressed || reduce ? depth * 0.6 : 0}px)`,
          boxShadow: `0 ${d}px 0 hsl(0 0% 0% / 0.25)`,
        }}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        {...props}
      >
        {children}
      </button>
    );
  }
);
DepthPressButton.displayName = "DepthPressButton";

export { DepthPressButton };
