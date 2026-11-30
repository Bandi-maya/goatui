"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SessionPackTileProps extends React.HTMLAttributes<HTMLDivElement> {
  packName?: string;
  used?: number;
  total?: number;
  expiryLabel?: string;
  onBookNext?: () => void;
}

const SessionPackTile = React.forwardRef<HTMLDivElement, SessionPackTileProps>(
  (
    {
      className,
      packName = "10-session grooming pack",
      used = 3,
      total = 10,
      expiryLabel = "Valid until 30 Jun 2027",
      onBookNext,
      ...props
    },
    ref
  ) => {
    const pct = Math.min(100, Math.round((used / Math.max(1, total)) * 100));
    const left = Math.max(0, total - used);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">{packName}</h3>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium tabular-nums text-primary">
            {left} left
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={used}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label={`${used} of ${total} sessions used`}
          className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[11px] text-muted-foreground">
          <span className="tabular-nums">
            {used} of {total} used
          </span>
          <span>{expiryLabel}</span>
        </div>
        <button
          type="button"
          onClick={onBookNext}
          className="mt-3 w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Book the next session
        </button>
      </div>
    );
  }
);
SessionPackTile.displayName = "SessionPackTile";

export { SessionPackTile };
