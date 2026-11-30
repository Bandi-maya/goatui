"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** What to wear on the day, plus a quick way to pin your outfit plan. */
export interface WeddingDressCodeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  couple?: string;
  code?: string;
  note?: string;
  options?: string[];
}

export const WeddingDressCodeRow = React.forwardRef<HTMLDivElement, WeddingDressCodeRowProps>(
  function WeddingDressCodeRow(
    {
      className,
      couple = "Priya and Tom",
      code = "garden party",
      note = "the wedding party is in maroon and gold, so those two are spoken for",
      options = ["Summer suit", "Saree", "Midi dress", "Linen shirt"],
      ...props
    },
    ref
  ) {
    const [plan, setPlan] = React.useState<string | null>(null);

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
          <p className="text-sm font-medium text-foreground">Dress code</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {code}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {couple} ask for {code}: {note}.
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
            ? "Light fabrics for the afternoon sun; heels sink on the lawn, mind."
            : plan + " it is. Photographs are at four, so arrive camera-ready."}
        </p>
      </div>
    );
  }
);

export default WeddingDressCodeRow;
