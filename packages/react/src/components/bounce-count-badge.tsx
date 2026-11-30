"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface BounceCountBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Number shown; the badge bounces whenever it changes. */
  count: number;
  /** Cap the display at this value with a plus. */
  max?: number;
  /** Accessible prefix, e.g. "3 unread messages". */
  label?: string;
}

/** A count badge that pops every time the number changes. */
const BounceCountBadge = React.forwardRef<HTMLSpanElement, BounceCountBadgeProps>(
  ({ count, max = 99, label, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const shown = count > max ? `${max}+` : String(count);
    return (
      <motion.span
        ref={ref}
        role="status"
        aria-label={label ? `${count} ${label}` : String(count)}
        key={shown}
        className={cn(
          "inline-grid min-w-[1.4rem] place-items-center rounded-full bg-primary px-1.5 py-0.5 text-xs font-bold text-primary-foreground",
          className
        )}
        initial={reduce ? false : { scale: 0.6 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 600, damping: 18 }}
        {...(props as object)}
      >
        <span aria-hidden="true">{shown}</span>
      </motion.span>
    );
  }
);
BounceCountBadge.displayName = "BounceCountBadge";

export { BounceCountBadge };
