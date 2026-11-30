"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { ArrowUpRightIcon } from "../lib/icons";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

export interface DeltaTrendBadgeProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Percent change. Negative values point down and turn destructive. */
  value: number;
  /** Decimal places. */
  digits?: number;
}

/** Trend badge: arrow turns and the number slides as the delta changes. */
export const DeltaTrendBadge = React.forwardRef<HTMLDivElement, DeltaTrendBadgeProps>(
  ({ value, digits = 1, className, ...props }, ref) => {
    const up = value >= 0;
    const text = `${up ? "+" : "\u2212"}${Math.abs(value).toFixed(digits)}%`;
    return (
      <div
        ref={ref}
        role="status"
        aria-label={`${up ? "Up" : "Down"} ${Math.abs(value).toFixed(digits)} percent`}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold tabular-nums transition-colors",
          up ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive",
          className
        )}
        {...props}
      >
        <motion.span className="grid" initial={false} animate={{ rotate: up ? 0 : 90 }} transition={springSnappy}>
          <ArrowUpRightIcon width={16} height={16} />
        </motion.span>
        <span className="relative inline-grid overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={text} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={springSnappy}>
              {text}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>
    );
  }
);
DeltaTrendBadge.displayName = "DeltaTrendBadge";
