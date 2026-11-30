"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ReadingSessionTileProps extends React.HTMLAttributes<HTMLDivElement> {
  book?: string;
  startPage?: number;
  currentPage?: number;
  elapsedMin?: number;
  onStop?: () => void;
}

/** Reading session tile: live session with pages read and pace. */
export const ReadingSessionTile = React.forwardRef<HTMLDivElement, ReadingSessionTileProps>(function ReadingSessionTile(
  { className, book = "The Name of the Wind", startPage = 388, currentPage = 412, elapsedMin = 35, onStop, ...props }, ref
) {
  const pages = Math.max(0, currentPage - startPage);
  const pace = elapsedMin > 0 ? Math.round((pages / elapsedMin) * 60) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{book}</p>
        <span className="flex shrink-0 items-center gap-1 text-[10px] font-medium text-success">
          <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-success motion-reduce:animate-none" />
          Session live
        </span>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2 text-center">
        {[
          { label: "pages", value: String(pages) },
          { label: "minutes", value: String(elapsedMin) },
          { label: "pages/hr", value: String(pace) },
        ].map((s) => (
          <div key={s.label} className="rounded-lg bg-muted px-1 py-1.5">
            <p className="text-base font-semibold tabular-nums text-foreground">{s.value}</p>
            <p className="text-[10px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
      <button type="button" onClick={onStop} className={cn("mt-3 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
        End session
      </button>
    </div>
  );
});
