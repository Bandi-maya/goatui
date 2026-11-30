"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface PressButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "children"> {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  /** Icon shown when off. */
  icon: React.ReactNode;
  /** Icon shown when on. Defaults to icon. */
  pressedIcon?: React.ReactNode;
  /** Optional count; shown with +1 added while pressed. */
  count?: number;
  /** Accessible name. Required because the button is icon-led. */
  "aria-label": string;
}

/** Toggle with a springy icon and an optional counter (like, save, follow). */
const PressButton = React.forwardRef<HTMLButtonElement, PressButtonProps>(
  ({ pressed, defaultPressed = false, onPressedChange, icon, pressedIcon, count, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultPressed);
    const on = pressed ?? inner;
    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={on}
        onClick={() => {
          if (pressed === undefined) setInner(!on);
          onPressedChange?.(!on);
        }}
        className={cn(
          "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-card px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          on && "border-primary/40 text-primary",
          className
        )}
        {...props}
      >
        <motion.span key={String(on)} initial={reduce ? false : { scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }} className="inline-flex">
          {on ? pressedIcon ?? icon : icon}
        </motion.span>
        {count !== undefined ? <span className="tabular-nums">{count + (on ? 1 : 0)}</span> : null}
      </button>
    );
  }
);
PressButton.displayName = "PressButton";

export { PressButton };
