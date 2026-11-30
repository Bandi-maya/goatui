"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/nav-icons";

export interface PagerClassicProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  /** Total number of pages. */
  pageCount: number;
  /** Controlled current page, 1-based. */
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** Pages shown on each side of the current page. */
  siblings?: number;
}

/** Builds the visible page list with "gap" markers, always keeping first and last. */
export function getPageRange(current: number, count: number, siblings = 1): Array<number | "gap"> {
  const slots = siblings * 2 + 5;
  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  if (count <= slots) return range(1, count);
  const edge = siblings * 2 + 3;
  if (current <= siblings + 3) return [...range(1, edge), "gap", count];
  if (current >= count - siblings - 2) return [1, "gap", ...range(count - edge + 1, count)];
  return [1, "gap", ...range(current - siblings, current + siblings), "gap", count];
}

/** Numbered pagination with ellipsis gaps, previous and next chevrons. */
const PagerClassic = React.forwardRef<HTMLElement, PagerClassicProps>(
  ({ pageCount, page, defaultPage = 1, onPageChange, siblings = 1, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultPage);
    const current = Math.min(Math.max(page ?? inner, 1), Math.max(pageCount, 1));
    const go = (p: number) => {
      const next = Math.min(Math.max(p, 1), pageCount);
      if (next === current) return;
      if (page === undefined) setInner(next);
      onPageChange?.(next);
    };
    const btn =
      "inline-flex h-9 min-w-8 items-center justify-center rounded-md px-1.5 text-sm sm:min-w-9 sm:px-2 font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

    return (
      <nav ref={ref} aria-label="Pagination" className={cn("flex flex-wrap items-center justify-center gap-1", className)} {...props}>
        <button type="button" aria-label="Previous page" disabled={current <= 1} onClick={() => go(current - 1)} className={cn(btn, "border border-border bg-card text-foreground hover:bg-muted")}>
          <ChevronLeftIcon className="h-4 w-4" />
        </button>
        {getPageRange(current, pageCount, siblings).map((p, i) =>
          p === "gap" ? (
            <span key={`g${i}`} aria-hidden className="inline-flex h-9 w-7 items-center justify-center text-muted-foreground">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              aria-label={`Page ${p}`}
              aria-current={p === current ? "page" : undefined}
              onClick={() => go(p)}
              className={cn(btn, p === current ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}
            >
              {p}
            </button>
          )
        )}
        <button type="button" aria-label="Next page" disabled={current >= pageCount} onClick={() => go(current + 1)} className={cn(btn, "border border-border bg-card text-foreground hover:bg-muted")}>
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </nav>
    );
  }
);
PagerClassic.displayName = "PagerClassic";

export { PagerClassic };
