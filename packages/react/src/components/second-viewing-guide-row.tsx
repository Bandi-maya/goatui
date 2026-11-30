"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Second viewing? Look past the paint this time. */
export interface SecondViewingGuideRowProps extends React.HTMLAttributes<HTMLDivElement> {
  ideas?: string[];
}

const DEFAULT_IDEAS = [
  "Run the taps and the shower together",
  "Check phone signal in every room",
  "Stand in the garden at road-noise hour",
  "Open the loft hatch with the agent",
];

export const SecondViewingGuideRow = React.forwardRef<HTMLDivElement, SecondViewingGuideRowProps>(
  function SecondViewingGuideRow({ className, ideas = DEFAULT_IDEAS, ...props }, ref) {
    const [shown, setShown] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Second viewing ideas</p>
          <button
            type="button"
            aria-expanded={shown}
            onClick={() => setShown((v) => !v)}
            className="rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
          >
            {shown ? "Hide the list" : "Show the list"}
          </button>
        </div>
        {shown && (
          <ul className="mt-2 space-y-1">
            {ideas.map((idea) => (
              <li key={idea} className="rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">
                {idea}
              </li>
            ))}
          </ul>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {shown
            ? "Bring a phone charger and a tape measure too."
            : "The first visit is for the heart; the second is for the head."}
        </p>
      </div>
    );
  }
);

export default SecondViewingGuideRow;
