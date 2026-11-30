"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Rain all week? The Sunday-morning call. */
export interface PitchInspectionRowProps extends React.HTMLAttributes<HTMLDivElement> {
  when?: string;
  inspector?: string;
  note?: string;
}

export const PitchInspectionRow = React.forwardRef<HTMLDivElement, PitchInspectionRowProps>(
  function PitchInspectionRow(
    {
      className,
      when = "8:15 on Sunday morning",
      inspector = "Col's doing the honours",
      note = "The call goes out by text, so nobody travels for nothing.",
      ...props
    },
    ref
  ) {
    const [subscribed, setSubscribed] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Pitch inspection</p>
          <span className="rounded-full bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning">
            decision {when}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          After a week of rain, {inspector}, fork in hand, at first light.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={subscribed}
          onClick={() => setSubscribed((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            subscribed ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {subscribed ? "You'll get the text" : "Text me the decision"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {subscribed
            ? "Done. If it's off, the message lands before you've had your tea."
            : "If it's on, you hear nothing and turn up as normal."}
        </p>
      </div>
    );
  }
);

export default PitchInspectionRow;
