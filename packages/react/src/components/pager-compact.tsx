"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/nav-icons";

export interface PagerCompactProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  pageCount: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
}

/** "3 / 12" fraction with chevrons and a jump-to-page field. */
const PagerCompact = React.forwardRef<HTMLElement, PagerCompactProps>(
  ({ pageCount, page, defaultPage = 1, onPageChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultPage);
    const current = Math.min(Math.max(page ?? inner, 1), Math.max(pageCount, 1));
    const id = React.useId();
    const [draft, setDraft] = React.useState("");
    const [invalid, setInvalid] = React.useState(false);

    const go = (p: number) => {
      const next = Math.min(Math.max(p, 1), pageCount);
      if (page === undefined) setInner(next);
      if (next !== current) onPageChange?.(next);
    };
    const jump = (e: React.FormEvent) => {
      e.preventDefault();
      const n = Number(draft);
      if (!Number.isInteger(n) || n < 1 || n > pageCount) {
        setInvalid(true);
        return;
      }
      setInvalid(false);
      setDraft("");
      go(n);
    };
    const icon =
      "inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

    return (
      <nav ref={ref} aria-label="Pagination" className={cn("flex flex-wrap items-center justify-between gap-3", className)} {...props}>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Previous page" disabled={current <= 1} onClick={() => go(current - 1)} className={icon}>
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <span aria-live="polite" className="min-w-14 text-center text-sm tabular-nums text-foreground">
            {current} <span className="text-muted-foreground">/ {pageCount}</span>
          </span>
          <button type="button" aria-label="Next page" disabled={current >= pageCount} onClick={() => go(current + 1)} className={icon}>
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
        <form onSubmit={jump} className="flex items-center gap-2">
          <label htmlFor={id} className="text-xs text-muted-foreground">
            Go to
          </label>
          <input
            id={id}
            inputMode="numeric"
            value={draft}
            aria-invalid={invalid || undefined}
            onChange={(e) => {
              setDraft(e.target.value.replace(/\D/g, ""));
              setInvalid(false);
            }}
            className={cn(
              "h-9 w-14 rounded-md border bg-background px-2 text-center text-sm tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              invalid ? "border-destructive" : "border-input"
            )}
          />
          <button type="submit" className="h-9 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Go
          </button>
        </form>
      </nav>
    );
  }
);
PagerCompact.displayName = "PagerCompact";

export { PagerCompact };
