"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The big inflatable: when it is up and who it is for. */
export interface InflatableSessionInfoRowProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  when?: string;
  forWho?: string;
  note?: string;
}

export const InflatableSessionInfoRow = React.forwardRef<HTMLDivElement, InflatableSessionInfoRowProps>(
  function InflatableSessionInfoRow(
    {
      className,
      name = "The Kraken",
      when = "Saturdays, 2 - 4 PM",
      forWho = "confident swimmers aged 8 and over",
      note = "A swim test of one width happens at the side before you climb on.",
      ...props
    },
    ref
  ) {
    const [counted, setCounted] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{name} inflatable</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {when}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">For {forWho}.</p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={counted}
          onClick={() => setCounted((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            counted ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {counted ? "You are counted in" : "Count us in"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {counted
            ? "Counted in. Come to the deep end ten minutes before the hour."
            : "Included with any swim ticket; no separate booking."}
        </p>
      </div>
    );
  }
);

export default InflatableSessionInfoRow;
