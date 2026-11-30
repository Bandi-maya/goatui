"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MaturityBadgeProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "children"> {
  "aria-label"?: string;
  /** e.g. "U/A 13+". */
  rating: string;
  /** Content descriptors, e.g. "violence, language". */
  reason?: string;
}

/** Maturity rating badge: boxed rating with an optional reason line. */
const MaturityBadge = React.forwardRef<HTMLElement, MaturityBadgeProps>(
  ({ className, "aria-label": ariaLabel, rating, reason, ...props }, ref) => (
    <span
      ref={ref}
      role="img"
      aria-label={ariaLabel ?? `Rated ${rating}${reason ? ` for ${reason}` : ""}`}
      className={cn("inline-flex items-center gap-2", className)}
      {...props}
    >
      <span className="inline-flex min-h-7 items-center rounded-md border-2 border-muted-foreground/60 px-1.5 text-xs font-bold tracking-wide text-foreground">
        {rating}
      </span>
      {reason && <span className="text-xs text-muted-foreground">{reason}</span>}
    </span>
  )
);
MaturityBadge.displayName = "MaturityBadge";

export { MaturityBadge };
