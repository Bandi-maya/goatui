"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon } from "../lib/icons";

export interface NoResultsSuggestionsProps extends React.HTMLAttributes<HTMLDivElement> {
  query?: string;
  correction?: string;
  popular?: string[];
  onUseSuggestion?: (query: string) => void;
  onClearFilters?: () => void;
}

const DEFAULT_POPULAR = ["linen shirts", "monsoon sale", "gift cards", "size guide"];

const NoResultsSuggestions = React.forwardRef<HTMLDivElement, NoResultsSuggestionsProps>(
  (
    {
      className,
      query = "linenn sharts",
      correction = "linen shirts",
      popular = DEFAULT_POPULAR,
      onUseSuggestion,
      onClearFilters,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 text-center sm:p-6",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <p className="font-serif text-lg text-foreground">
        No results for &ldquo;{query}&rdquo;
      </p>
      {correction ? (
        <p className="mt-2 text-sm text-muted-foreground">
          Did you mean{" "}
          <button
            type="button"
            onClick={() => onUseSuggestion?.(correction)}
            className="font-medium text-primary underline-offset-2 transition-colors hover:text-primary/80 hover:underline"
          >
            {correction}
          </button>
          ?
        </p>
      ) : null}
      <div className="mt-4 border-t border-dashed border-border pt-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Popular right now
        </p>
        <ul className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
          {popular.map((p) => (
            <li key={p}>
              <button
                type="button"
                onClick={() => onUseSuggestion?.(p)}
                className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs text-foreground transition-colors hover:bg-muted"
              >
                {p}
                <ArrowRightIcon className="h-3 w-3 text-muted-foreground" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={onClearFilters}
        className="mt-4 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Clear all filters
      </button>
    </div>
  )
);
NoResultsSuggestions.displayName = "NoResultsSuggestions";

export { NoResultsSuggestions };
