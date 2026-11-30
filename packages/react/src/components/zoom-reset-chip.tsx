"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XSmallIcon } from "../lib/geo";

export interface ZoomResetChipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReset"> {
  /** Render only while zoomed. */
  zoomed: boolean;
  /** Current window as text, such as "Mar 3 to Mar 9". */
  rangeLabel?: string;
  onReset: () => void;
  resetLabel?: string;
}

/** Chip that appears when a chart is zoomed. It says what range is showing and resets with one press (44px). A polite live region says when zoom starts and ends. The region stays in the page so the change is announced. */
export function ZoomResetChip({ zoomed, rangeLabel, onReset, resetLabel = "Reset zoom", className, ...props }: ZoomResetChipProps) {
  return (
    <div role="status" className={className} {...props}>
      {zoomed && (
        <span className={cn("inline-flex items-center rounded-full border border-border bg-card pl-3 text-xs text-card-foreground")}>
          <span>{rangeLabel ? `Zoomed: ${rangeLabel}` : "Zoomed in"}</span>
          <button type="button" onClick={onReset} className="ml-1 inline-flex min-h-11 items-center gap-1 rounded-full px-3 font-medium text-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"><XSmallIcon width={12} height={12} />{resetLabel}</button>
        </span>
      )}
      {!zoomed && <span className="sr-only">Zoom reset</span>}
    </div>
  );
}
