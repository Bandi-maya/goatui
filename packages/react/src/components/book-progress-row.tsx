"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface BookProgressRowProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  author?: string;
  currentPage?: number;
  totalPages?: number;
}

/** Book progress row: cover initials, title, author and page progress. */
export const BookProgressRow = React.forwardRef<HTMLDivElement, BookProgressRowProps>(function BookProgressRow(
  { className, title = "The Name of the Wind", author = "Patrick Rothfuss", currentPage = 412, totalPages = 662, ...props }, ref
) {
  const pct = totalPages > 0 ? Math.min(100, Math.round((currentPage / totalPages) * 100)) : 0;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <InitialsAvatar name={title} size={40} className="shrink-0 rounded-md" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <p className="min-w-0 flex-1 break-words text-sm font-medium text-foreground">{title}</p>
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{pct}%</span>
        </div>
        <p className="break-words text-xs text-muted-foreground">{author}</p>
        <div role="progressbar" aria-valuemin={0} aria-valuemax={totalPages} aria-valuenow={currentPage} aria-label={`${title}: ${pct}% read`} className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">p. {currentPage} / {totalPages}</span>
    </div>
  );
});
