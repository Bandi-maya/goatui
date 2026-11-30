"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The unplugged song circle on the second Sunday. */
export interface MicSongCircleRowProps extends React.HTMLAttributes<HTMLDivElement> {
  when?: string;
  note?: string;
}

export const MicSongCircleRow = React.forwardRef<HTMLDivElement, MicSongCircleRowProps>(
  function MicSongCircleRow(
    {
      className,
      when = "the second Sunday, four till six",
      note = "no PA, no list, chairs in a ring in the snug",
      ...props
    },
    ref
  ) {
    const [plan, setPlan] = React.useState<string | null>(null);
    const options = ["I'll come and listen", "I'll bring a song"];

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
          <p className="text-sm font-medium text-foreground">Song circle</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            unplugged
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The quieter cousin of the big night: {when}, {note}.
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
            ? "Listeners are as welcome as players. Cake usually appears."
            : plan === "I'll bring a song"
              ? "Grand. One song each to start, then round again if there's time."
              : "Pull up a chair. You can always pass when the turn comes round."}
        </p>
      </div>
    );
  }
);

export default MicSongCircleRow;
