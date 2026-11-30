"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface SheetPageThumbProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "onSelect"> {
  title?: string;
  page?: number;
  totalPages?: number;
  current?: boolean;
  onSelect?: () => void;
}

/** Sheet music page thumb tile: stave sketch, page number, current marker. */
export const SheetPageThumb = React.forwardRef<HTMLButtonElement, SheetPageThumbProps>(function SheetPageThumb(
  { className, title = "Fur Elise", page = 2, totalPages = 6, current = false, onSelect, ...props }, ref
) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      aria-pressed={current}
      className={cn(
        "w-full max-w-[150px] rounded-xl border bg-card p-2 text-left transition-colors",
        current ? "border-primary" : "border-border hover:bg-muted",
        FOCUS_RING, className
      )}
      {...props}
    >
      <div className="relative rounded-md bg-background p-2" aria-hidden="true">
        {[0, 1, 2].map((row) => (
          <div key={row} className={cn("space-y-[2px]", row > 0 && "mt-2")}>
            {[0, 1, 2, 3, 4].map((line) => (
              <div key={line} className="h-px w-full bg-muted-foreground/30" />
            ))}
            <div className="flex gap-1.5 pt-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="size-1 rounded-full bg-muted-foreground/50" style={{ marginTop: `${(i * 2 + row) % 5}px` }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-1.5 break-words text-xs font-medium text-foreground">{title}</p>
      <div className="flex items-center justify-between text-[10px] text-muted-foreground">
        <span className="tabular-nums">Page {page} of {totalPages}</span>
        {current && <span className="font-medium text-primary">Playing</span>}
      </div>
    </button>
  );
});
