"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** We collect your car and bring it back. */
export interface CollectionReturnRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  windows?: string[];
  radius?: string;
}

export const CollectionReturnRow = React.forwardRef<HTMLDivElement, CollectionReturnRowProps>(
  function CollectionReturnRow(
    {
      className,
      price = "free within 5 miles",
      windows = ["Morning collect, evening return", "Evening collect, next-day return"],
      radius = "5 miles",
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState(0);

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
          <p className="text-sm font-medium text-foreground">Collect and return</p>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          For workshop jobs within {radius}, we pick the car up and bring it home when it's done.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {windows.map((w, i) => (
            <button
              key={w}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === i ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {w}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {windows[picked]}: keys handed over on your doorstep, car back with the job sheet in the glovebox.
        </p>
      </div>
    );
  }
);

export default CollectionReturnRow;
