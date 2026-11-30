"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LibraryBranchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  branch?: string;
  distance?: string;
  openNow?: boolean;
  hoursToday?: string;
  selected?: boolean;
  onSelect?: () => void;
}

/** Library branch row: branch, distance, open hours and pickup selection. */
export const LibraryBranchRow = React.forwardRef<HTMLDivElement, LibraryBranchRowProps>(function LibraryBranchRow(
  { className, branch = "Willowbranch Library", distance = "1.2 km", openNow = true, hoursToday = "9 AM - 8 PM", selected, onSelect, ...props }, ref
) {
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      role="radio"
      aria-checked={!!selected}
      onClick={onSelect}
      className={cn(
        "flex w-full items-center gap-3 border-b border-border bg-transparent py-2.5 text-left last:border-0",
        className
      )}
      {...(props as React.HTMLAttributes<HTMLButtonElement>)}
    >
      <span className={cn("size-2 shrink-0 rounded-full", openNow ? "bg-success" : "bg-destructive")} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{branch}</p>
        <p className="break-words text-xs text-muted-foreground">{openNow ? "Open now" : "Closed"} · {hoursToday} · {distance}</p>
      </div>
      <span
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-full border",
          selected ? "border-primary bg-primary" : "border-input bg-background"
        )}
        aria-hidden="true"
      >
        {selected && (
          <svg viewBox="0 0 24 24" className="size-3 fill-primary-foreground"><path d="M9.55 17.3L4.8 12.55l1.4-1.4 3.35 3.35 8.25-8.25 1.4 1.4-9.65 9.65z" /></svg>
        )}
      </span>
    </button>
  );
});
