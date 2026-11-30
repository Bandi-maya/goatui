"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ClickRingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button label. */
  children: React.ReactNode;
}

/** Each click sends one ring expanding from the button's own outline, then it fades away. */
const ClickRingButton = React.forwardRef<HTMLButtonElement, ClickRingButtonProps>(
  ({ children, className, onClick, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [ring, setRing] = React.useState(0);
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
            if (!reduce) setRing((r) => r + 1);
            onClick?.(e);
          }}
          {...props}
        >
          {children}
        </button>
        {ring > 0 ? (
          <motion.span
            key={ring}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-lg border-2 border-primary"
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ scale: 1.35, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        ) : null}
      </span>
    );
  }
);
ClickRingButton.displayName = "ClickRingButton";

export { ClickRingButton };
