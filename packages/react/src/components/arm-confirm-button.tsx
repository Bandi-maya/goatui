"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ArmConfirmButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onConfirm"> {
  /** Label at rest. */
  label: string;
  /** Label while armed. */
  armedLabel?: string;
  /** Milliseconds the button stays armed before resetting. */
  armMs?: number;
  /** Called when the armed press lands. */
  onConfirm?: () => void;
}

/** A two-step confirm: the first press arms the button, the second fires; waiting too long resets it. */
const ArmConfirmButton = React.forwardRef<HTMLButtonElement, ArmConfirmButtonProps>(
  ({ label, armedLabel = "Sure?", armMs = 3000, onConfirm, className, onClick, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [armed, setArmed] = React.useState(false);
    const timer = React.useRef<number | undefined>(undefined);

    React.useEffect(() => () => window.clearTimeout(timer.current), []);

    const reset = () => {
      window.clearTimeout(timer.current);
      setArmed(false);
    };

    return (
      <button
        ref={ref}
        type="button"
        data-armed={armed}
        aria-label={armed ? armedLabel : label}
        className={cn(
          "rounded-lg px-5 py-2.5 text-sm font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring",
          armed ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground",
          !reduce && armed && "animate-pulse",
          className
        )}
        onClick={(e) => {
          if (armed) {
            reset();
            onConfirm?.();
          } else {
            setArmed(true);
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => setArmed(false), armMs);
          }
          onClick?.(e);
        }}
        {...props}
      >
        {armed ? armedLabel : label}
      </button>
    );
  }
);
ArmConfirmButton.displayName = "ArmConfirmButton";

export { ArmConfirmButton };
