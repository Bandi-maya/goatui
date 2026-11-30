"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeforeAfterCompareProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  beforeUrl?: string;
  afterUrl?: string;
  /** 0-1 handle position. */
  position?: number;
  onPositionChange?: (position: number) => void;
}

/** Before and after compare: edited photo over the original with a draggable split handle. */
export const BeforeAfterCompare = React.forwardRef<HTMLDivElement, BeforeAfterCompareProps>(function BeforeAfterCompare(
  { className, beforeUrl, afterUrl, position = 0.5, onPositionChange, ...props }, ref
) {
  const pct = Math.min(Math.max(position, 0), 1);
  return (
    <div ref={ref} className={cn("relative w-full max-w-sm select-none overflow-hidden rounded-xl border border-border bg-muted", className)} {...props}>
      {afterUrl ? <img alt="After editing" src={afterUrl} className="block aspect-[4/3] w-full object-cover" /> : <div className="aspect-[4/3] w-full" aria-label="After editing" />}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pct * 100}%` }}>
        {beforeUrl ? (
          <img alt="Before editing" src={beforeUrl} className="block aspect-[4/3] w-full max-w-none object-cover" style={{ width: `${100 / Math.max(pct, 0.01)}%` }} />
        ) : (
          <div aria-label="Before editing" className="aspect-[4/3] w-full bg-muted-foreground/20" />
        )}
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Compare position"
        aria-valuenow={Math.round(pct * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") onPositionChange?.(Math.min(pct + 0.05, 1));
          if (e.key === "ArrowLeft") onPositionChange?.(Math.max(pct - 0.05, 0));
        }}
        className="absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 cursor-ew-resize bg-card outline-none focus-visible:ring-2 focus-visible:ring-ring"
        style={{ left: `${pct * 100}%` }}
      >
        <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card text-[9px] font-bold text-foreground shadow">
          &lt;&gt;
        </span>
      </div>
    </div>
  );
});
