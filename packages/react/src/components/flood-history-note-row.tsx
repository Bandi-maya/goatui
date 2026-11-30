"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Flood history, disclosed plainly. */
export interface FloodHistoryNoteRowProps extends React.HTMLAttributes<HTMLDivElement> {
  summary?: string;
  detail?: string;
  source?: string;
}

export const FloodHistoryNoteRow = React.forwardRef<HTMLDivElement, FloodHistoryNoteRowProps>(
  function FloodHistoryNoteRow(
    {
      className,
      summary = "No flooding at the house in the sellers' eleven years.",
      detail = "The brook at the lane end overtopped in 2014, reaching the front gate but not the door. A bund was added in 2016.",
      source = "Seller disclosure and the public flood map",
      ...props
    },
    ref
  ) {
    const [expanded, setExpanded] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Flood history</p>
        <p className="mt-2 text-sm text-foreground">{summary}</p>
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
        >
          {expanded ? "Hide the detail" : "Read the full disclosure"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {expanded ? detail : `Source: ${source}.`}
        </p>
      </div>
    );
  }
);

export default FloodHistoryNoteRow;
