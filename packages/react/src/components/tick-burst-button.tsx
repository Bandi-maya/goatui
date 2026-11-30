"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface TickBurstButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button label. */
  children: React.ReactNode;
  /** Number of ticks in the burst. */
  ticks?: number;
}

/** A ring of short ticks snaps outward from the button on click; no confetti, no particles left behind. */
const TickBurstButton = React.forwardRef<HTMLButtonElement, TickBurstButtonProps>(
  ({ children, ticks = 8, className, onClick, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [burst, setBurst] = React.useState(0);
    return (
      <span className="relative inline-flex">
        <button
          ref={ref}
          type="button"
          className={cn(
            "rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring",
            className
          )}
          onClick={(e) => {
            if (!reduce) setBurst((b) => b + 1);
            onClick?.(e);
          }}
          {...props}
        >
          {children}
        </button>
        {burst > 0 ? (
          <span key={burst} aria-hidden="true" data-burst={burst} className="pointer-events-none absolute inset-0">
            {Array.from({ length: ticks }).map((_, i) => {
              const angle = (i / ticks) * Math.PI * 2;
              return (
                <motion.span
                  key={i}
                  className="absolute left-1/2 top-1/2 h-3 w-0.5 origin-center rounded-full bg-primary"
                  style={{ rotate: `${(angle * 180) / Math.PI}deg` }}
                  initial={{ x: "-50%", y: "-50%", opacity: 0.9, scale: 0.4 }}
                  animate={{
                    x: `calc(-50% + ${Math.cos(angle) * 34}px)`,
                    y: `calc(-50% + ${Math.sin(angle) * 34}px)`,
                    opacity: 0,
                    scale: 1,
                  }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                />
              );
            })}
          </span>
        ) : null}
      </span>
    );
  }
);
TickBurstButton.displayName = "TickBurstButton";

export { TickBurstButton };
