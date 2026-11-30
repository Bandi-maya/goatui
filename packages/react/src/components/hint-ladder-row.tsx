"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface HintLadderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  challenge?: string;
  hints?: string[];
  defaultRevealed?: number;
  onReveal?: (revealed: number) => void;
}

const DEMO_HINTS = [
  "You only need one pass through the array.",
  "Keep a running total instead of pushing to a new array.",
  "Use reduce: the accumulator starts at 0 and adds each badge's xp.",
];

/** Hint reveal ladder row: reveal hints one at a time for a challenge. */
export const HintLadderRow = React.forwardRef<HTMLDivElement, HintLadderRowProps>(function HintLadderRow(
  { className, challenge = "Sum all badge xp", hints = DEMO_HINTS, defaultRevealed = 1, onReveal, ...props }, ref
) {
  const [revealed, setRevealed] = React.useState(Math.min(defaultRevealed, hints.length));
  const allOut = revealed >= hints.length;
  const reveal = () => {
    const next = Math.min(revealed + 1, hints.length);
    setRevealed(next);
    onReveal?.(next);
  };
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">Hints</p>
        <p className="shrink-0 break-words text-xs text-muted-foreground">{challenge}</p>
      </div>
      <ol className="mt-2 space-y-1.5" aria-label={`Hints for ${challenge}`}>
        {hints.slice(0, revealed).map((h, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold tabular-nums text-primary" aria-hidden="true">
              {i + 1}
            </span>
            <p className="min-w-0 break-words text-xs leading-relaxed text-foreground">{h}</p>
          </li>
        ))}
        {revealed === 0 && <li className="break-words text-xs text-muted-foreground">No hints revealed yet.</li>}
      </ol>
      <button
        type="button"
        onClick={reveal}
        disabled={allOut}
        className={cn(
          "mt-3 w-full rounded-lg px-3 py-1.5 text-xs font-medium",
          allOut ? "bg-muted text-muted-foreground" : "bg-primary/10 text-primary hover:bg-primary/15",
          FOCUS_RING
        )}
      >
        {allOut ? "All hints revealed" : `Reveal next hint (${hints.length - revealed} left)`}
      </button>
    </div>
  );
});
