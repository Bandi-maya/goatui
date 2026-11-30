"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface IconSwapToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "onToggle"> {
  /** Icon shown while on. */
  onIcon: React.ReactNode;
  /** Icon shown while off. */
  offIcon: React.ReactNode;
  /** Controlled state; omit for uncontrolled. */
  on?: boolean;
  defaultOn?: boolean;
  onToggle?: (on: boolean) => void;
  /** Accessible names for the two states. */
  labels?: { on: string; off: string };
}

/** A round toggle whose icon swaps with a rotate-and-scale flip. */
const IconSwapToggle = React.forwardRef<HTMLButtonElement, IconSwapToggleProps>(
  (
    { onIcon, offIcon, on, defaultOn = false, onToggle, labels = { on: "On", off: "Off" }, className, onClick, ...props },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultOn);
    const active = on !== undefined ? on : inner;

    const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      const next = !active;
      if (on === undefined) setInner(next);
      onToggle?.(next);
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={active}
        aria-label={active ? labels.on : labels.off}
        className={cn(
          "relative grid h-11 w-11 place-items-center overflow-hidden rounded-full border bg-card text-foreground transition-colors duration-200",
          active ? "border-primary/40 text-primary" : "border-border",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className
        )}
        onClick={toggle}
        {...props}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={active ? "on" : "off"}
            className="grid place-items-center"
            initial={reduce ? { opacity: 0 } : { rotate: -90, scale: 0.5, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { rotate: 90, scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {active ? onIcon : offIcon}
          </motion.span>
        </AnimatePresence>
      </button>
    );
  }
);
IconSwapToggle.displayName = "IconSwapToggle";

export { IconSwapToggle };
