"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ShimmerListProps extends React.HTMLAttributes<HTMLDivElement> {
  rows?: number;
  /** Show a circular avatar bone per row. */
  withAvatar?: boolean;
}

const ShimmerList = React.forwardRef<HTMLDivElement, ShimmerListProps>(
  ({ rows = 5, withAvatar = true, className, ...props }, ref) => (
    <div
      ref={ref}
      role="status"
      aria-label="Loading list"
      className={cn("flex flex-col divide-y divide-border rounded-xl border border-border bg-card", className)}
      {...props}
    >
      {Array.from({ length: Math.max(1, rows) }).map((_, i) => (
        <div key={i} data-testid="shimmer-row" className="relative flex items-center gap-3 overflow-hidden px-4 py-3">
          {withAvatar ? <div aria-hidden className="h-9 w-9 shrink-0 rounded-full bg-muted" /> : null}
          <div className="min-w-0 flex-1">
            <div aria-hidden className="h-3.5 w-1/3 rounded bg-muted" />
            <div aria-hidden className="mt-1.5 h-3 w-2/3 rounded bg-muted" />
          </div>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-foreground/10"
            animate={{ left: ["-33%", "100%"] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "linear", delay: i * 0.12 }}
          />
        </div>
      ))}
      <span className="sr-only">Loading...</span>
    </div>
  ),
);
ShimmerList.displayName = "ShimmerList";
export { ShimmerList };
