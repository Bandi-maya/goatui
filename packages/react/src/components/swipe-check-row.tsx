"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface SwipeCheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "children"> {
  label: React.ReactNode;
  /** Accessible name for the tick button. */
  "aria-label"?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Drag distance in px that toggles the row. Default 90. */
  threshold?: number;
  /** Text revealed behind the row while dragging. Default "Done". */
  revealLabel?: string;
}

/** A todo row: drag right past the threshold to toggle it, or tap the tick. */
const SwipeCheckRow = React.forwardRef<HTMLDivElement, SwipeCheckRowProps>(
  ({ label, checked, defaultChecked = false, onCheckedChange, threshold = 90, revealLabel = "Done", className, "aria-label": ariaLabel, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultChecked);
    const on = checked ?? inner;
    const toggle = () => {
      if (checked === undefined) setInner(!on);
      onCheckedChange?.(!on);
    };
    return (
      <div ref={ref} className={cn("relative w-full max-w-xs overflow-hidden rounded-xl bg-primary", className)} {...props}>
        <span className="absolute inset-y-0 left-4 grid place-items-center text-sm font-medium text-primary-foreground">{revealLabel}</span>
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 140 }}
          dragElastic={0.05}
          dragSnapToOrigin
          onDragEnd={(_, info) => {
            if (info.offset.x > threshold) toggle();
          }}
          whileTap={{ scale: 0.99 }}
          className="relative flex min-h-12 touch-pan-y items-center justify-between gap-3 rounded-xl border border-border bg-card px-3"
        >
          <span className={cn("text-sm transition-colors", on ? "text-muted-foreground line-through" : "text-foreground")}>{label}</span>
          <button
            type="button"
            role="checkbox"
            aria-checked={on}
            aria-label={ariaLabel ?? (typeof label === "string" ? label : "Toggle")}
            onClick={toggle}
            className={cn("grid size-11 place-items-center rounded-full", FOCUS_RING)}
          >
            <span
              className={cn(
                "grid size-6 place-items-center rounded-full border text-[11px] transition-colors",
                on ? "border-transparent bg-primary text-primary-foreground" : "border-input"
              )}
            >
              {on ? "\u2713" : ""}
            </span>
          </button>
        </motion.div>
      </div>
    );
  }
);
SwipeCheckRow.displayName = "SwipeCheckRow";

export { SwipeCheckRow };
