"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon } from "../lib/icons";

export interface FilterSuggestion {
  id: string;
  title: string;
  detail: string;
  matchCount: number;
}

export interface FilterSuggestionsProps extends React.HTMLAttributes<HTMLDivElement> {
  query?: string;
  suggestions?: FilterSuggestion[];
  onApply?: (id: FilterSuggestion["id"]) => void;
}

const DEFAULT_SUGGESTIONS: FilterSuggestion[] = [
  { id: "fs-1", title: "People named Asha", detail: "Search teammates instead", matchCount: 3 },
  { id: "fs-2", title: "Files changed this week", detail: "Narrow by modified date", matchCount: 41 },
  { id: "fs-3", title: "Invoices over Rs 10,000", detail: "Add an amount filter", matchCount: 12 },
];

const FilterSuggestions = React.forwardRef<HTMLDivElement, FilterSuggestionsProps>(
  ({ className, query = "asha invoice", suggestions = DEFAULT_SUGGESTIONS, onApply, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <p className="text-xs text-muted-foreground">
        Try these filters for <span className="font-medium text-foreground">&ldquo;{query}&rdquo;</span>
      </p>
      <ul className="mt-2 space-y-1.5">
        {suggestions.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => onApply?.(s.id)}
              className="flex w-full items-center gap-3 rounded-md border border-border p-2.5 text-left transition-colors hover:bg-muted"
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-foreground">{s.title}</span>
                <span className="block truncate text-[11px] text-muted-foreground">{s.detail}</span>
              </span>
              <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
                {s.matchCount} match{s.matchCount === 1 ? "" : "es"}
              </span>
              <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
);
FilterSuggestions.displayName = "FilterSuggestions";

export { FilterSuggestions };
