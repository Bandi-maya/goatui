"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface TablePagerProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** Current page, starting at 1. */
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  /** Choices for the page size select. Leave out to hide it. */
  pageSizes?: number[];
  onPageSizeChange?: (size: number) => void;
}

const btn = "grid h-8 min-w-8 place-items-center rounded-md border border-border px-2 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 disabled:hover:bg-transparent";

/** Footer for a paged table: the visible range, a page size select, and first, previous, next and last buttons. Changing the size goes back to page 1. */
const TablePager = React.forwardRef<HTMLElement, TablePagerProps>(
  ({ page, pageSize, total, onPageChange, pageSizes, onPageSizeChange, className, ...props }, ref) => {
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const cur = Math.min(Math.max(1, page), pages);
    const from = total === 0 ? 0 : (cur - 1) * pageSize + 1;
    const to = Math.min(total, cur * pageSize);
    return (
      <nav ref={ref} aria-label="Pagination" className={cn("flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground", className)} {...props}>
        <p role="status" aria-live="polite">{from}-{to} of {total}</p>
        <div className="flex items-center gap-3">
          {pageSizes && onPageSizeChange ? (
            <label className="flex items-center gap-2">Rows per page
              <select value={pageSize} onChange={(e) => { onPageSizeChange(Number(e.target.value)); onPageChange(1); }} className="h-8 rounded-md border border-border bg-background px-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {pageSizes.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
          ) : null}
          <span>Page {cur} of {pages}</span>
          <div className="flex gap-1">
            <button type="button" aria-label="First page" disabled={cur <= 1} onClick={() => onPageChange(1)} className={btn}>«</button>
            <button type="button" aria-label="Previous page" disabled={cur <= 1} onClick={() => onPageChange(cur - 1)} className={btn}>‹</button>
            <button type="button" aria-label="Next page" disabled={cur >= pages} onClick={() => onPageChange(cur + 1)} className={btn}>›</button>
            <button type="button" aria-label="Last page" disabled={cur >= pages} onClick={() => onPageChange(pages)} className={btn}>»</button>
          </div>
        </div>
      </nav>
    );
  }
);
TablePager.displayName = "TablePager";
export { TablePager };
