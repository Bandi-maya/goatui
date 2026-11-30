"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** What the free fifteen-minute tour covers. */
export interface FirstVisitTourRowProps extends React.HTMLAttributes<HTMLDivElement> {
  covers?: string[];
  note?: string;
}

const DEFAULT_COVERS = [
  "The gym floor and the quiet end",
  "How the kit adjusts, no guessing",
  "Where sessions with your trainer happen",
];

export const FirstVisitTourRow = React.forwardRef<HTMLDivElement, FirstVisitTourRowProps>(
  function FirstVisitTourRow(
    {
      className,
      covers = DEFAULT_COVERS,
      note = "No workout clothes needed; come as you are.",
      ...props
    },
    ref
  ) {
    const [saved, setSaved] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The fifteen-minute tour</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            Free, no strings
          </span>
        </div>
        <ul className="mt-2 space-y-1">
          {covers.map((item) => (
            <li key={item} className="rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => setSaved((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            saved ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {saved ? "Tour saved for you" : "Save the tour for later"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {saved ? "Saved. Mention it at the desk any day this week." : "Tours run whenever the desk is staffed."}
        </p>
      </div>
    );
  }
);

export default FirstVisitTourRow;
