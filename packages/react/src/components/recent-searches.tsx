"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { ClockIcon } from "../lib/date-shared";

export interface RecentSearchesProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  searches?: string[];
  onSelect?: (query: string) => void;
  onClear?: () => void;
  title?: string;
  clearLabel?: string;
}

/** Recent-searches chip row with a clear action. */
export const RecentSearches = React.forwardRef<HTMLDivElement, RecentSearchesProps>(function RecentSearches(
  { className, searches = [], onSelect, onClear, title = "Recent searches", clearLabel = "Clear", ...props }, ref
) {
  if (searches.length === 0) return null;
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</h3>
        {onClear && (
          <button type="button" onClick={onClear} className={cn("rounded text-xs font-medium text-muted-foreground transition-colors hover:text-foreground", FOCUS_RING)}>
            {clearLabel}
          </button>
        )}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {searches.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSelect?.(s)}
            className={cn("flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-full border border-border px-3 text-sm text-foreground transition-colors hover:bg-muted", FOCUS_RING)}
          >
            <ClockIcon className="size-3.5 text-muted-foreground" />
            {s}
          </button>
        ))}
      </div>
    </div>
  );
});
