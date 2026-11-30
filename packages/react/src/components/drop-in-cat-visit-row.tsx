"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Cats do not need walks: a quick drop-in for litter, food and a hello. */
export interface DropInCatVisitRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onBook"> {
  catName?: string;
  durationLabel?: string;
  tasks?: string[];
  onBook?: () => void;
}

export const DropInCatVisitRow = React.forwardRef<HTMLDivElement, DropInCatVisitRowProps>(
  function DropInCatVisitRow(
    {
      className,
      catName = "Sample Cat",
      durationLabel = "15 min drop-in",
      tasks = ["Scoop the litter", "Top up food and water", "Say hello, if she allows it"],
      onBook,
      ...props
    },
    ref
  ) {
    const [booked, setBooked] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">{catName}</p>
          <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs tabular-nums text-muted-foreground">
            {durationLabel}
          </span>
        </div>
        <ul className="mt-2 space-y-1">
          {tasks.map((t) => (
            <li key={t} className="flex items-start gap-2 text-xs text-muted-foreground">
              <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
              {t}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            setBooked(true);
            onBook?.();
          }}
          disabled={booked}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {booked ? "Drop-in booked" : "Book a drop-in"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {booked
            ? "Booked. You get a photo when the sitter is in."
            : "Shorter and cheaper than a walk."}
        </p>
      </div>
    );
  }
);

export default DropInCatVisitRow;
