"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { LoaderIcon } from "../lib/nav-icons";

export interface PagerLoadMoreProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Items already on screen. */
  loaded: number;
  /** Total items available. */
  total: number;
  /** Shows a spinner and disables the button. */
  loading?: boolean;
  /** Called when the button is pressed. */
  onLoadMore?: () => void;
  /** Noun for the count line. */
  noun?: string;
  loadLabel?: string;
  doneLabel?: string;
}

/** Progress line plus a "load more" button that turns into a finished state. */
const PagerLoadMore = React.forwardRef<HTMLDivElement, PagerLoadMoreProps>(
  ({ loaded, total, loading = false, onLoadMore, noun = "items", loadLabel = "Load more", doneLabel = "You have seen everything", className, ...props }, ref) => {
    const done = loaded >= total;
    const pct = total ? Math.min(100, Math.round((loaded / total) * 100)) : 0;
    return (
      <div ref={ref} className={cn("flex w-full flex-col items-center gap-3", className)} {...props}>
        <p className="text-xs text-muted-foreground" aria-live="polite">
          Showing <span className="tabular-nums text-foreground">{Math.min(loaded, total)}</span> of <span className="tabular-nums">{total}</span> {noun}
        </p>
        <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Items loaded" className="h-1 w-full max-w-xs overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out" style={{ width: `${pct}%` }} />
        </div>
        {done ? (
          <p className="text-sm text-muted-foreground">{doneLabel}</p>
        ) : (
          <button
            type="button"
            disabled={loading}
            aria-busy={loading || undefined}
            onClick={onLoadMore}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-60"
          >
            {loading && <LoaderIcon className="h-4 w-4 animate-spin" />}
            {loading ? "Loading" : loadLabel}
          </button>
        )}
      </div>
    );
  }
);
PagerLoadMore.displayName = "PagerLoadMore";

export { PagerLoadMore };
