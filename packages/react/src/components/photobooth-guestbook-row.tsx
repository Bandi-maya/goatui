"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PhotoboothGuestbookRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pages filled. */
  filled: number;
  /** Pages in the book. */
  pages: number;
}


/** A guestbook pages row. A small open book, a bar filled to the pages used, and a line in words (Guestbook 38 of 60 pages filled). Counts are props from the desk, nothing is advised. */
const PhotoboothGuestbookRow = React.forwardRef<HTMLDivElement, PhotoboothGuestbookRowProps>(({ filled, pages, className, ...props }, ref) => {
  const pct = Math.min(100, Math.max(0, (filled / (pages || 1)) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-3 text-foreground">
        <svg viewBox="0 0 32 24" className="h-7 w-9 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M16 5C12 3 7 3 3 4v16c4-1 9-1 13 1 4-2 9-2 13-1V4c-4-1-9-1-13 1zM16 5v16" /></svg>
        <span className="h-4 flex-1 overflow-hidden rounded-md border-2 border-foreground"><span className="block h-full bg-foreground" style={{ width: `${pct}%` }} /></span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Guestbook ${filled} of ${pages} pages filled`}</p>
    </div>
  );
});
PhotoboothGuestbookRow.displayName = "PhotoboothGuestbookRow";

export { PhotoboothGuestbookRow };
