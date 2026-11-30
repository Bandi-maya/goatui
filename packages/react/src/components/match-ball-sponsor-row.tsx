"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Put your name on this week's match ball. */
export interface MatchBallSponsorRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  fixture?: string;
  includes?: string;
}

export const MatchBallSponsorRow = React.forwardRef<HTMLDivElement, MatchBallSponsorRowProps>(
  function MatchBallSponsorRow(
    {
      className,
      price = "£20",
      fixture = "Sunday's home game with Bredon Victoria",
      includes = "a mention in the team sheet and first dibs on the ball if it goes in the hedge",
      ...props
    },
    ref
  ) {
    const [sponsored, setSponsored] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Match ball sponsor</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Sponsor the ball for {fixture}: {includes}.
        </p>
        <button
          type="button"
          aria-pressed={sponsored}
          onClick={() => setSponsored((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            sponsored ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {sponsored ? "Ball sponsored" : "Sponsor this week's ball"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {sponsored
            ? "Marvellous. The treasurer will catch you at the bar; cash in the brown envelope as ever."
            : "It keeps the club in new balls all season without touching the subs."}
        </p>
      </div>
    );
  }
);

export default MatchBallSponsorRow;
