"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Who we got in the cup. */
export interface CupDrawRowProps extends React.HTMLAttributes<HTMLDivElement> {
  round?: string;
  opponent?: string;
  homeAway?: string;
  note?: string;
}

export const CupDrawRow = React.forwardRef<HTMLDivElement, CupDrawRowProps>(
  function CupDrawRow(
    {
      className,
      round = "the quarter-final",
      opponent = "St Aldhelm's Reserves",
      homeAway = "at home",
      note = "They beat us 3-2 in the league in October, so there's a score to settle.",
      ...props
    },
    ref
  ) {
    const [accepted, setAccepted] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Cup draw</p>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            {round}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Out of the hat: {opponent}, {homeAway}.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={accepted}
          onClick={() => setAccepted((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            accepted ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {accepted ? "Fixture accepted" : "Accept the fixture"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {accepted
            ? "Accepted with the league. The date lands in the fixture list once they confirm."
            : "Accepting just means we don't forfeit the tie; the date can still move."}
        </p>
      </div>
    );
  }
);

export default CupDrawRow;
