"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ArrowSlideButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button label. */
  children: React.ReactNode;
  /** Arrow direction. */
  direction?: "right" | "left";
}

/** The arrow slides ahead on hover or focus while the label makes room for it. */
const ArrowSlideButton = React.forwardRef<HTMLButtonElement, ArrowSlideButtonProps>(
  ({ children, direction = "right", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [active, setActive] = React.useState(false);
    const on = active && !reduce;
    const arrow = (
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-200 ease-out"
        style={{ transform: on ? `translateX(${direction === "right" ? 4 : -4}px)` : "none" }}
      >
        {direction === "right" ? "→" : "←"}
      </span>
    );
    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          "inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        {...props}
      >
        {direction === "left" && arrow}
        <span className="inline-block transition-transform duration-200 ease-out" style={{ transform: on ? `translateX(${direction === "right" ? -2 : 2}px)` : "none" }}>
          {children}
        </span>
        {direction === "right" && arrow}
      </button>
    );
  }
);
ArrowSlideButton.displayName = "ArrowSlideButton";

export { ArrowSlideButton };
