"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";

export interface ResultsRefineInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  totalCount?: number;
  placeholder?: string;
  onRefine?: (text: string, matchCount: number) => void;
  matchesFor?: (text: string) => number;
}

const DEFAULT_MATCHES = (text: string) => {
  const t = text.trim().length;
  if (t === 0) return 24;
  return Math.max(0, 24 - t * 3);
};

const ResultsRefineInput = React.forwardRef<HTMLDivElement, ResultsRefineInputProps>(
  (
    {
      className,
      totalCount = 24,
      placeholder = "Filter these results...",
      onRefine,
      matchesFor = DEFAULT_MATCHES,
      ...props
    },
    ref
  ) => {
    const [text, setText] = React.useState("");
    const matches = matchesFor(text);
    const change = (v: string) => {
      setText(v);
      onRefine?.(v, matchesFor(v));
    };
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            aria-label="Filter within results"
            placeholder={placeholder}
            value={text}
            onChange={(e) => change(e.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          {text ? (
            <button
              type="button"
              aria-label="Clear refinement"
              onClick={() => change("")}
              className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <XIcon className="h-3.5 w-3.5" aria-hidden />
            </button>
          ) : null}
        </div>
        <p className="mt-1.5 border-t border-dashed border-border pt-1.5 text-[11px] text-muted-foreground" role="status">
          {text
            ? `${matches} of ${totalCount} results match "${text}"`
            : `Refine ${totalCount} results without a new search`}
        </p>
      </div>
    );
  }
);
ResultsRefineInput.displayName = "ResultsRefineInput";

export { ResultsRefineInput };
