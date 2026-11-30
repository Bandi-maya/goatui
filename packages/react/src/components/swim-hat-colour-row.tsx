"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HatGroup {
  colour: string;
  stages: string;
}

/** Which hat colour means which lesson group. */
export interface SwimHatColourRowProps extends React.HTMLAttributes<HTMLDivElement> {
  groups?: HatGroup[];
  whereToBuy?: string;
}

const DEFAULT_GROUPS: HatGroup[] = [
  { colour: "Green", stages: "Stages 1 - 3" },
  { colour: "Orange", stages: "Stages 4 - 5" },
  { colour: "Silver", stages: "Stages 6 - 7" },
];

export const SwimHatColourRow = React.forwardRef<HTMLDivElement, SwimHatColourRowProps>(
  function SwimHatColourRow(
    {
      className,
      groups = DEFAULT_GROUPS,
      whereToBuy = "Hats are £3 at reception in every colour.",
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Hat colours</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {groups.map((group) => (
            <button
              key={group.colour}
              type="button"
              aria-pressed={picked === group.colour}
              onClick={() => setPicked(group.colour)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === group.colour ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {group.colour}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked
            ? `${picked} hats are ${groups.find((group) => group.colour === picked)?.stages}. ${whereToBuy}`
            : `Every lesson group wears its own colour so teachers can see at a glance. ${whereToBuy}`}
        </p>
      </div>
    );
  }
);

export default SwimHatColourRow;
