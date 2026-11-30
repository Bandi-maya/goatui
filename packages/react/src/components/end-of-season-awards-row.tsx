"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Award {
  title: string;
  winner: string;
}

/** The do: trophies, speeches and a buffet. */
export interface EndOfSeasonAwardsRowProps extends React.HTMLAttributes<HTMLDivElement> {
  when?: string;
  awards?: Award[];
}

export const EndOfSeasonAwardsRow = React.forwardRef<HTMLDivElement, EndOfSeasonAwardsRowProps>(
  function EndOfSeasonAwardsRow(
    {
      className,
      when = "Friday 12 June, the clubhouse, 7:30",
      awards = [
        { title: "Player of the year", winner: "voted by the squad, counted by the treasurer" },
        { title: "Top scorer", winner: "currently level at 14 each, two games left" },
        { title: "Most improved", winner: "the gaffer's pick" },
      ],
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Awards night</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {when}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The annual do: {awards.length} trophies, a buffet, and speeches that run long.
        </p>
        <button
          type="button"
          aria-pressed={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            open ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {open ? "Hide the categories" : "See the categories"}
        </button>
        {open && (
          <ul className="mt-2 space-y-1">
            {awards.map((a) => (
              <li key={a.title} className="text-xs">
                <span className="font-medium text-foreground">{a.title}</span>
                <span className="text-muted-foreground"> - {a.winner}</span>
              </li>
            ))}
          </ul>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open
            ? "Voting slips go round at the last home game; one vote per player, no voting for yourself."
            : "Partners welcome, and the buffet always runs out of sausage rolls first."}
        </p>
      </div>
    );
  }
);

export default EndOfSeasonAwardsRow;
