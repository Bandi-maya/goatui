"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface OdometerBadgeProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Current count. Clamped to the digit range. */
  value: number;
  /** Number of digit columns. */
  digits?: number;
  /** Visible caption before the digits. */
  caption?: string;
  /** Screen reader text. Defaults to "{value} {caption}". */
  announce?: string;
}

function Column({ d }: { d: number }) {
  return (
    <span className="relative inline-block h-[1.25em] w-[0.62em] overflow-hidden" aria-hidden="true">
      <motion.span className="absolute inset-x-0 top-0 flex flex-col" initial={false} animate={{ y: `${-d * 10}%` }} transition={springSoft}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="h-[1.25em] text-center leading-[1.25em]">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/** Count badge whose digits roll like an odometer. */
export const OdometerBadge = React.forwardRef<HTMLDivElement, OdometerBadgeProps>(
  ({ value, digits = 4, caption, announce, className, ...props }, ref) => {
    const max = 10 ** digits - 1;
    const v = Math.max(0, Math.min(max, Math.round(value)));
    const cols = String(v).padStart(digits, "0").split("").map(Number);
    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        className={cn("inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-semibold text-foreground", className)}
        {...props}
      >
        {caption && <span className="text-xs font-medium text-muted-foreground">{caption}</span>}
        <span className="inline-flex tabular-nums">
          {cols.map((d, i) => (
            <Column key={i} d={d} />
          ))}
        </span>
        <span className="sr-only">{announce ?? `${v} ${caption ?? ""}`.trim()}</span>
      </div>
    );
  }
);
OdometerBadge.displayName = "OdometerBadge";
