"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Where we're playing and who's got the whistle. */
export interface PitchAndRefereeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  pitch?: string;
  referee?: string;
  note?: string;
}

export const PitchAndRefereeRow = React.forwardRef<HTMLDivElement, PitchAndRefereeRowProps>(
  function PitchAndRefereeRow(
    {
      className,
      pitch = "Pitch 3 at Marston Playing Fields",
      referee = "Colin Bryce, league-appointed",
      note = "Colin did our cup semi last year and let the game flow nicely.",
      ...props
    },
    ref
  ) {
    const [confirmed, setConfirmed] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Pitch and referee</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            Sunday, 10:30
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {pitch}. In the middle: {referee}.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={confirmed}
          onClick={() => setConfirmed((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            confirmed ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {confirmed ? "Pitch confirmed" : "Confirm the pitch booking"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {confirmed
            ? "Confirmed with the council. The ref fee is in the envelope as usual."
            : "The council wants confirmation by Thursday or the slot goes back."}
        </p>
      </div>
    );
  }
);

export default PitchAndRefereeRow;
