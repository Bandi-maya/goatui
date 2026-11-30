"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface FlashConfirmButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button label. */
  children: React.ReactNode;
  /** Label shown during the success flash; defaults to the resting label. */
  flashLabel?: React.ReactNode;
  /** Milliseconds the flash lasts. */
  flashMs?: number;
}

/** On click the button flashes a success tone and settles back, no morphing, no spinner. */
const FlashConfirmButton = React.forwardRef<HTMLButtonElement, FlashConfirmButtonProps>(
  ({ children, flashLabel, flashMs = 1200, className, onClick, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [flashed, setFlashed] = React.useState(false);
    const timer = React.useRef<number | undefined>(undefined);

    React.useEffect(() => () => window.clearTimeout(timer.current), []);

    return (
      <button
        ref={ref}
        type="button"
        data-flashed={flashed}
        className={cn(
          "rounded-lg px-5 py-2.5 text-sm font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring",
          flashed ? "bg-[hsl(160_60%_38%)] text-white" : "bg-primary text-primary-foreground",
          className
        )}
        onClick={(e) => {
          setFlashed(true);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setFlashed(false), reduce ? 400 : flashMs);
          onClick?.(e);
        }}
        {...props}
      >
        {flashed ? flashLabel ?? children : children}
      </button>
    );
  }
);
FlashConfirmButton.displayName = "FlashConfirmButton";

export { FlashConfirmButton };
