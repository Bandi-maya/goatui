"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { type LoaderBaseProps } from "../lib/loader-utils";

export interface CountdownRingBadgeProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Total seconds. */
  total: number;
  /** Seconds left. */
  remaining: number;
  /** At or below this many seconds the ring turns urgent. */
  urgentAt?: number;
  /** Diameter in px. */
  size?: number;
}

/** Ring timer badge that shows mm:ss and turns urgent near zero. */
export const CountdownRingBadge = React.forwardRef<HTMLDivElement, CountdownRingBadgeProps>(
  ({ total, remaining, urgentAt = 10, size = 80, className, style, ...props }, ref) => {
    const left = Math.max(0, Math.min(total, Math.round(remaining)));
    const c = 2 * Math.PI * 36;
    const urgent = left > 0 && left <= urgentAt;
    const mm = String(Math.floor(left / 60)).padStart(2, "0");
    const ss = String(left % 60).padStart(2, "0");
    return (
      <div
        ref={ref}
        role="timer"
        aria-label={`${left} seconds left`}
        data-urgent={urgent}
        className={cn("relative grid place-items-center text-foreground", className)}
        style={{ width: size, height: size, ...style }}
        {...props}
      >
        <svg viewBox="0 0 80 80" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="none" strokeWidth="5" className="stroke-muted" />
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={total > 0 ? c * (1 - left / total) : c}
            className={cn("transition-[stroke-dashoffset,stroke] duration-1000 ease-linear motion-reduce:transition-none", urgent ? "stroke-destructive" : "stroke-primary")}
          />
        </svg>
        <span className={cn("relative text-sm font-bold tabular-nums", urgent && "text-destructive")}>
          {mm}:{ss}
        </span>
      </div>
    );
  }
);
CountdownRingBadge.displayName = "CountdownRingBadge";
