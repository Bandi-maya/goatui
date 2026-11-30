"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DsClock, DsSearch, DsX, highlightMatch } from "./discovery-shared";

export interface SearchSuggestionListProps {
  query?: string;
  suggestions?: string[];
  recent?: string[];
  recentLabel?: string;
  suggestionsLabel?: string;
  onSelect?: (value: string) => void;
  onRemoveRecent?: (value: string) => void;
  className?: string;
}

const DEFAULT_SUGGESTIONS = ["design tokens", "dark mode palette", "dashboard layout", "data table filters"];

const SearchSuggestionList = React.forwardRef<HTMLDivElement, SearchSuggestionListProps>(
  (
    {
      query = "",
      suggestions = DEFAULT_SUGGESTIONS,
      recent = [],
      recentLabel = "Recent",
      suggestionsLabel = "Suggestions",
      onSelect,
      onRemoveRecent,
      className,
    },
    ref,
  ) => {
    const filtered = query
      ? suggestions.filter((s) => s.toLowerCase().includes(query.toLowerCase()))
      : suggestions;
    const showRecent = !query && recent.length > 0;

    return (
      <div ref={ref} role="listbox" aria-label="Search suggestions" className={cn("py-1", className)}>
        {showRecent ? (
          <>
            <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{recentLabel}</p>
            {recent.map((r) => (
              <div key={r} role="option" aria-selected={false} className="group flex items-center gap-2.5 px-3 py-1.5 hover:bg-accent/60">
                <DsClock width={13} height={13} className="shrink-0 text-muted-foreground" />
                <button type="button" onClick={() => onSelect?.(r)} className="min-w-0 flex-1 truncate text-left text-sm text-foreground">
                  {r}
                </button>
                {onRemoveRecent ? (
                  <button
                    type="button"
                    aria-label={`Remove ${r} from recent`}
                    onClick={() => onRemoveRecent(r)}
                    className="shrink-0 rounded p-0.5 text-muted-foreground opacity-0 hover:bg-accent group-hover:opacity-100"
                  >
                    <DsX width={11} height={11} />
                  </button>
                ) : null}
              </div>
            ))}
          </>
        ) : null}
        <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{suggestionsLabel}</p>
        {filtered.length === 0 ? (
          <p className="px-3 py-2 text-xs text-muted-foreground">No suggestions.</p>
        ) : (
          filtered.map((s) => (
            <div key={s} role="option" aria-selected={false} className="flex items-center gap-2.5 px-3 py-1.5 hover:bg-accent/60">
              <DsSearch width={13} height={13} className="shrink-0 text-muted-foreground" />
              <button type="button" onClick={() => onSelect?.(s)} className="min-w-0 flex-1 truncate text-left text-sm text-foreground">
                {highlightMatch(s, query)}
              </button>
            </div>
          ))
        )}
      </div>
    );
  },
);
SearchSuggestionList.displayName = "SearchSuggestionList";
export { SearchSuggestionList };
