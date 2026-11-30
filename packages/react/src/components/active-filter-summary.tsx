"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { XSmallIcon } from "../lib/select-shared";

export interface ActiveFilter {
  id: string;
  label: string;
  /** e.g. facet name. */
  group?: string;
}

export interface ActiveFilterSummaryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRemove"> {
  filters?: ActiveFilter[];
  onRemove?: (id: string) => void;
  onClearAll?: () => void;
  resultCount?: number;
  clearLabel?: string;
}

/** Active-filter summary: removable filter tokens with result count and clear-all. */
export const ActiveFilterSummary = React.forwardRef<HTMLDivElement, ActiveFilterSummaryProps>(function ActiveFilterSummary(
  { className, filters = [], onRemove, onClearAll, resultCount, clearLabel = "Clear all", ...props }, ref
) {
  if (filters.length === 0 && resultCount == null) return null;
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-2", className)} {...props}>
      {resultCount != null && (
        <span className="text-sm text-muted-foreground">
          <span className="font-semibold tabular-nums text-foreground">{resultCount}</span> results
        </span>
      )}
      {filters.map((f) => (
        <span key={f.id} className="flex min-h-7 items-center gap-1 rounded-full bg-muted ps-3 pe-1 text-xs font-medium text-foreground">
          {f.group && <span className="text-muted-foreground">{f.group}:</span>}
          {f.label}
          <button
            type="button"
            aria-label={`Remove filter ${f.label}`}
            onClick={() => onRemove?.(f.id)}
            className={cn("grid size-5 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground", FOCUS_RING)}
          >
            <XSmallIcon />
          </button>
        </span>
      ))}
      {filters.length > 0 && onClearAll && (
        <button type="button" onClick={onClearAll} className={cn("rounded text-xs font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline", FOCUS_RING)}>
          {clearLabel}
        </button>
      )}
    </div>
  );
});
