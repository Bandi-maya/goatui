"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The offal shelf: not on display, ask. */
export interface CounterOffalShelfRowProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: string[];
  note?: string;
}

export const CounterOffalShelfRow = React.forwardRef<HTMLDivElement, CounterOffalShelfRowProps>(
  function CounterOffalShelfRow(
    {
      className,
      items = ["lambs' liver", "kidneys", "oxtail"],
      note = "not on display - ask and we bring it out",
      ...props
    },
    ref
  ) {
    const [aside, setAside] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The offal shelf</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            ask us
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Today: {items.join(", ")} - {note}.
        </p>
        <button
          type="button"
          aria-pressed={aside}
          onClick={() => setAside((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            aside ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {aside ? "Liver put aside" : "Put liver aside"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {aside
            ? "A pound of lambs' liver under the counter with your name on it."
            : "It sells by word of mouth; the regulars ask first."}
        </p>
      </div>
    );
  }
);

export default CounterOffalShelfRow;
