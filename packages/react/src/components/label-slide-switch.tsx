"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface LabelSlideSwitchProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "onToggle"> {
  /** Controlled state; omit for uncontrolled. */
  checked?: boolean;
  /** Initial state when uncontrolled. */
  defaultChecked?: boolean;
  /** Called with the next state. */
  onToggle?: (checked: boolean) => void;
  /** Labels inside the track. */
  onLabel?: string;
  offLabel?: string;
  /** Accessible label. */
  ariaLabel?: string;
}

/** A switch whose track labels slide across with the thumb, so the active word always sits under it. */
const LabelSlideSwitch = React.forwardRef<HTMLButtonElement, LabelSlideSwitchProps>(
  ({ checked, defaultChecked = false, onToggle, onLabel = "On", offLabel = "Off", ariaLabel = "Toggle", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultChecked);
    const on = checked ?? inner;
    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={ariaLabel}
        className={cn(
          "relative inline-flex h-8 w-20 items-center overflow-hidden rounded-full border border-border outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
          on ? "bg-primary" : "bg-muted",
          className
        )}
        onClick={() => {
          const next = !on;
          if (checked === undefined) setInner(next);
          onToggle?.(next);
        }}
        {...props}
      >
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 flex items-center"
          initial={false}
          animate={{ x: on ? "0%" : "-50%" }}
          transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
          style={{ width: "200%" }}
        >
          <span className={cn("flex w-1/2 items-center pl-2 text-xs font-medium", on ? "text-primary-foreground" : "text-transparent")}>{onLabel}</span>
          <span className={cn("flex w-1/2 items-center justify-end pr-2 text-xs font-medium", on ? "text-transparent" : "text-muted-foreground")}>{offLabel}</span>
        </motion.span>
        <motion.span
          aria-hidden="true"
          className="absolute top-1 h-6 w-6 rounded-full bg-background shadow"
          initial={false}
          animate={{ left: on ? "calc(100% - 28px)" : "4px" }}
          transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
        />
      </button>
    );
  }
);
LabelSlideSwitch.displayName = "LabelSlideSwitch";

export { LabelSlideSwitch };
