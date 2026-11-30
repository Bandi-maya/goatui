"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/nav-icons";

export interface PagerCursorProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** Total number of rows. */
  total: number;
  /** Zero-based offset of the first visible row (controlled). */
  offset?: number;
  defaultOffset?: number;
  pageSize?: number;
  defaultPageSize?: number;
  pageSizes?: readonly number[];
  onChange?: (state: { offset: number; pageSize: number }) => void;
}

/** "21-30 of 148" range label, rows-per-page select and previous / next chevrons. */
const PagerCursor = React.forwardRef<HTMLElement, PagerCursorProps>(
  ({ total, offset, defaultOffset = 0, pageSize, defaultPageSize = 10, pageSizes = [10, 25, 50], onChange, className, ...props }, ref) => {
    const [innerOffset, setInnerOffset] = React.useState(defaultOffset);
    const [innerSize, setInnerSize] = React.useState(defaultPageSize);
    const size = pageSize ?? innerSize;
    const off = Math.min(offset ?? innerOffset, Math.max(total - 1, 0));
    const from = total === 0 ? 0 : off + 1;
    const to = Math.min(off + size, total);

    const commit = (nextOffset: number, nextSize: number) => {
      if (offset === undefined) setInnerOffset(nextOffset);
      if (pageSize === undefined) setInnerSize(nextSize);
      onChange?.({ offset: nextOffset, pageSize: nextSize });
    };
    const icon =
      "inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

    return (
      <nav ref={ref} aria-label="Pagination" className={cn("flex flex-wrap items-center justify-between gap-x-4 gap-y-2", className)} {...props}>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          Rows
          <select
            value={size}
            onChange={(e) => commit(0, Number(e.target.value))}
            className="h-9 rounded-md border border-input bg-background px-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {pageSizes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-center gap-2">
          <span aria-live="polite" className="text-sm tabular-nums text-foreground">
            {from}-{to} <span className="text-muted-foreground">of {total}</span>
          </span>
          <button type="button" aria-label="Previous rows" disabled={off <= 0} onClick={() => commit(Math.max(0, off - size), size)} className={icon}>
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Next rows" disabled={off + size >= total} onClick={() => commit(off + size, size)} className={icon}>
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </nav>
    );
  }
);
PagerCursor.displayName = "PagerCursor";

export { PagerCursor };
