"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SplitLabelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Label at rest. */
  label: string;
  /** Label swapped in on hover or focus; defaults to the resting label. */
  hoverLabel?: string;
}

/** The label splits vertically on hover: the top copy slides out, the twin slides in. */
const SplitLabelButton = React.forwardRef<HTMLButtonElement, SplitLabelButtonProps>(
  ({ label, hoverLabel, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [active, setActive] = React.useState(false);
    const on = active && !reduce;
    return (
      <button
        ref={ref}
        type="button"
        aria-label={on ? (hoverLabel ?? label) : label}
        className={cn(
          "rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        {...props}
      >
        <span className="relative block overflow-hidden" aria-hidden="true">
          <span
            className="block transition-transform duration-200 ease-out"
            style={{ transform: on ? "translateY(-110%)" : "none" }}
          >
            {label}
          </span>
          <span
            className="absolute inset-0 block transition-transform duration-200 ease-out"
            style={{ transform: on ? "none" : "translateY(110%)" }}
          >
            {hoverLabel ?? label}
          </span>
        </span>
      </button>
    );
  }
);
SplitLabelButton.displayName = "SplitLabelButton";

export { SplitLabelButton };
