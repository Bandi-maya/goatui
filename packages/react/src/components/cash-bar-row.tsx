"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The bar: whose round it is, and until when. */
export interface CashBarRowProps extends React.HTMLAttributes<HTMLDivElement> {
  couple?: string;
  tabUntil?: string;
  note?: string;
}

export const CashBarRow = React.forwardRef<HTMLDivElement, CashBarRowProps>(
  function CashBarRow(
    {
      className,
      couple = "Priya and Tom",
      tabUntil = "ten o'clock",
      note = "after that the venue bar takes cards, and the prices are kind",
      ...props
    },
    ref
  ) {
    const [plan, setPlan] = React.useState<string | null>(null);
    const options = ["I'll stick to the tab", "Card for me later"];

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
          <p className="text-sm font-medium text-foreground">The bar</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            tab until {tabUntil}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {couple} cover the tab until {tabUntil}; {note}.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={plan === o}
              onClick={() => setPlan(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                plan === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {plan === null
            ? "Last orders on the tab are called at half nine."
            : plan === "I'll stick to the tab"
              ? "Sensible. Fizz at the toast is covered too."
              : "The card machines are quick, and there's no minimum spend."}
        </p>
      </div>
    );
  }
);

export default CashBarRow;
