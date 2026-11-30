"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaginationFooterProps {
  page?: number;
  defaultPage?: number;
  pageSize?: number;
  total?: number;
  onPageChange?: (page: number) => void;
  className?: string;
}

const PaginationFooter = React.forwardRef<HTMLDivElement, PaginationFooterProps>(
  ({ page, defaultPage = 1, pageSize = 20, total = 128, onPageChange, className }, ref) => {
    const [inner, setInner] = React.useState(defaultPage);
    const current = page ?? inner;
    const pageCount = Math.max(1, Math.ceil(total / pageSize));
    const clamped = Math.min(current, pageCount);
    const from = total === 0 ? 0 : (clamped - 1) * pageSize + 1;
    const to = Math.min(clamped * pageSize, total);

    const go = (p: number) => {
      const next = Math.max(1, Math.min(p, pageCount));
      if (page === undefined) setInner(next);
      onPageChange?.(next);
    };

    return (
      <div ref={ref} className={cn("flex items-center justify-between gap-3 border-t border-border px-1 pt-3", className)}>
        <p className="text-xs text-muted-foreground" data-testid="pagination-summary">
          Showing {from}-{to} of {total} results
        </p>
        <nav aria-label="Pagination" className="flex items-center gap-1">
          <button
            type="button"
            disabled={clamped <= 1}
            onClick={() => go(clamped - 1)}
            className="rounded-md border border-border px-2.5 py-1 text-xs text-foreground hover:bg-accent disabled:opacity-40"
          >
            Previous
          </button>
          <span className="px-2 text-xs text-muted-foreground" aria-live="polite">
            Page {clamped} of {pageCount}
          </span>
          <button
            type="button"
            disabled={clamped >= pageCount}
            onClick={() => go(clamped + 1)}
            className="rounded-md border border-border px-2.5 py-1 text-xs text-foreground hover:bg-accent disabled:opacity-40"
          >
            Next
          </button>
        </nav>
      </div>
    );
  },
);
PaginationFooter.displayName = "PaginationFooter";
export { PaginationFooter };
