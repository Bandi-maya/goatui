"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface BacklogItemRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  ticket?: string;
  /** Story point estimate. */
  estimate?: number;
  priority?: "urgent" | "high" | "medium" | "low";
  selected?: boolean;
  onSelect?: (selected: boolean) => void;
  dragHandleLabel?: string;
}

const PRI_CLS = {
  urgent: "text-destructive",
  high: "text-warning",
  medium: "text-primary",
  low: "text-muted-foreground",
} as const;

/** Backlog item row with drag handle, priority, ticket and point estimate. */
export const BacklogItemRow = React.forwardRef<HTMLDivElement, BacklogItemRowProps>(function BacklogItemRow(
  { className, title = "Bulk import from CSV", ticket = "GOAT-201", estimate = 5, priority = "medium", selected = false, onSelect, dragHandleLabel = "Drag to reorder", ...props }, ref
) {
  return (
    <div ref={ref} data-selected={selected || undefined} className={cn("flex w-full items-center gap-2 rounded-lg border px-2 py-2", selected ? "border-primary bg-primary/5" : "border-border bg-card", className)} {...props}>
      <span role="button" tabIndex={0} aria-label={dragHandleLabel} className={cn("cursor-grab touch-none rounded p-1 text-muted-foreground", FOCUS_RING)}>
        <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden="true">
          <circle cx="9" cy="6" r="1.5" />
          <circle cx="15" cy="6" r="1.5" />
          <circle cx="9" cy="12" r="1.5" />
          <circle cx="15" cy="12" r="1.5" />
          <circle cx="9" cy="18" r="1.5" />
          <circle cx="15" cy="18" r="1.5" />
        </svg>
      </span>
      {onSelect && (
        <input type="checkbox" aria-label={`Select ${ticket}`} checked={selected} onChange={(e) => onSelect(e.target.checked)} className={cn("size-3.5 shrink-0 accent-primary", FOCUS_RING)} />
      )}
      <span className={cn("shrink-0 font-mono text-[11px]", PRI_CLS[priority])}>{ticket}</span>
      <span className="min-w-0 flex-1 break-words text-sm text-foreground">{title}</span>
      <span aria-label={`${estimate} points`} className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-medium tabular-nums text-muted-foreground">
        {estimate}
      </span>
    </div>
  );
});
