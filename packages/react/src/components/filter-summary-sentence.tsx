"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FilterToken {
  id: string;
  label: string;
  value: string;
}

export interface FilterSummarySentenceProps extends React.HTMLAttributes<HTMLDivElement> {
  noun?: string;
  tokens?: FilterToken[];
  sortLabel?: string;
  onEditToken?: (id: FilterToken["id"]) => void;
}

const DEFAULT_TOKENS: FilterToken[] = [
  { id: "t-color", label: "colour", value: "red" },
  { id: "t-price", label: "price", value: "under Rs 2,000" },
  { id: "t-stock", label: "availability", value: "in stock" },
];

const FilterSummarySentence = React.forwardRef<HTMLDivElement, FilterSummarySentenceProps>(
  (
    {
      className,
      noun = "dresses",
      tokens = DEFAULT_TOKENS,
      sortLabel = "newest first",
      onEditToken,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <p className="text-sm leading-7 text-muted-foreground">
        Showing <span className="font-medium text-foreground">{noun}</span>
        {tokens.map((t) => (
          <React.Fragment key={t.id}>
            {" "}
            <button
              type="button"
              onClick={() => onEditToken?.(t.id)}
              title={`Edit ${t.label}`}
              className="inline-flex items-baseline rounded border border-dashed border-primary/40 bg-primary/5 px-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
            >
              {t.value}
            </button>
          </React.Fragment>
        ))}
        , sorted <span className="font-medium text-foreground">{sortLabel}</span>.
      </p>
      <p className="mt-1 text-[11px] text-muted-foreground">Tap a highlighted phrase to change it.</p>
    </div>
  )
);
FilterSummarySentence.displayName = "FilterSummarySentence";

export { FilterSummarySentence };
