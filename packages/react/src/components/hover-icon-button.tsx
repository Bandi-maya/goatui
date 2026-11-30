"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface HoverIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button label. */
  children: React.ReactNode;
  /** Icon at rest. */
  icon: React.ReactNode;
  /** Icon swapped in on hover or focus. */
  hoverIcon: React.ReactNode;
}

/** The resting icon slides up and out while the hover icon slides in from below. */
const HoverIconButton = React.forwardRef<HTMLButtonElement, HoverIconButtonProps>(
  ({ children, icon, hoverIcon, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [active, setActive] = React.useState(false);
    const on = active && !reduce;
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
        <span className="relative inline-flex h-4 w-4 overflow-hidden" data-active={on}>
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center transition-transform duration-200 ease-out"
            style={{ transform: on ? "translateY(-110%)" : "none" }}
          >
            {icon}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center transition-transform duration-200 ease-out"
            style={{ transform: on ? "none" : "translateY(110%)" }}
          >
            {hoverIcon}
          </span>
        </span>
        {children}
      </button>
    );
  }
);
HoverIconButton.displayName = "HoverIconButton";

export { HoverIconButton };
