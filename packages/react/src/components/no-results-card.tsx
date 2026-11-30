"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DsSearch } from "./discovery-shared";

export interface NoResultsCardProps {
  query?: string;
  title?: string;
  suggestions?: string[];
  onSuggestion?: (value: string) => void;
  onClear?: () => void;
  clearLabel?: string;
  className?: string;
}

const NoResultsCard = React.forwardRef<HTMLDivElement, NoResultsCardProps>(
  (
    {
      query,
      title,
      suggestions = ["design tokens", "dark mode", "data table"],
      onSuggestion,
      onClear,
      clearLabel = "Clear search",
      className,
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn("flex flex-col items-center rounded-xl border border-dashed border-border bg-card px-6 py-10 text-center", className)}
    >
      <span className="rounded-full bg-muted p-3 text-muted-foreground"><DsSearch width={20} height={20} /></span>
      <h3 className="mt-4 text-sm font-semibold text-foreground">
        {title ?? (query ? `No results for "${query}"` : "No results")}
      </h3>
      <p className="mt-1 max-w-sm text-xs text-muted-foreground">Check the spelling or try one of these instead.</p>
      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSuggestion?.(s)}
            className="rounded-full border border-border bg-background px-2.5 py-1 text-xs text-foreground hover:bg-accent"
          >
            {s}
          </button>
        ))}
      </div>
      {onClear ? (
        <button type="button" onClick={onClear} className="mt-4 text-xs font-medium text-foreground underline underline-offset-4 hover:opacity-80">
          {clearLabel}
        </button>
      ) : null}
    </div>
  ),
);
NoResultsCard.displayName = "NoResultsCard";
export { NoResultsCard };
