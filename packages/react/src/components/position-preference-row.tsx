"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Tap positions in order of preference; the coach sees the ranking. */
export interface PositionPreferenceRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRank"> {
  player?: string;
  positions?: string[];
  onRank?: (ranked: string[]) => void;
}

export const PositionPreferenceRow = React.forwardRef<HTMLDivElement, PositionPreferenceRowProps>(
  function PositionPreferenceRow(
    {
      className,
      player = "Ishaan T.",
      positions = ["Goalkeeper", "Defence", "Midfield", "Forward"],
      onRank,
      ...props
    },
    ref
  ) {
    const [ranked, setRanked] = React.useState<string[]>([]);
    const done = ranked.length === positions.length;
    const pick = (position: string) => {
      if (ranked.includes(position)) return;
      const next = [...ranked, position];
      setRanked(next);
      if (next.length === positions.length) onRank?.(next);
    };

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
          <p className="text-sm font-medium text-foreground">Position preference</p>
          <span className="text-xs tabular-nums text-muted-foreground">
            {ranked.length}/{positions.length} ranked
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{player}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {positions.map((position) => {
            const rank = ranked.indexOf(position);
            const chosen = rank >= 0;
            return (
              <button
                key={position}
                type="button"
                aria-pressed={chosen}
                onClick={() => pick(position)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                  chosen
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/70"
                )}
              >
                {chosen ? `${rank + 1}. ` : ""}
                {position}
              </button>
            );
          })}
        </div>
        {ranked.length > 0 && !done && (
          <button
            type="button"
            onClick={() => setRanked([])}
            className="mt-3 rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
          >
            Start again
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? `Ranked: ${ranked.join(", ")}. Sent to the coach.`
            : ranked.length > 0
              ? `First choice: ${ranked[0]}. Tap the rest in order.`
              : "Tap positions in the order your child would enjoy them."}
        </p>
      </div>
    );
  }
);

export default PositionPreferenceRow;
