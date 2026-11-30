"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EyeIcon } from "../lib/icons";

/** How the sitter gets into the building, hidden until they need it. */
export interface GateAccessNoteRowProps
  extends React.HTMLAttributes<HTMLDivElement> {
  gateLabel?: string;
  codeLabel?: string;
  floorLabel?: string;
}

export const GateAccessNoteRow = React.forwardRef<HTMLDivElement, GateAccessNoteRowProps>(
  function GateAccessNoteRow(
    {
      className,
      gateLabel = "Side gate, black door",
      codeLabel = "Keypad 1187",
      floorLabel = "Third floor, flat 3B",
      ...props
    },
    ref
  ) {
    const [revealed, setRevealed] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Getting in</p>
        <p className="mt-1 text-xs text-muted-foreground">{gateLabel}</p>
        <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
          {revealed ? `${codeLabel}. ${floorLabel}.` : "Code hidden until an active booking."}
        </p>
        <button
          type="button"
          aria-pressed={revealed}
          onClick={() => setRevealed(!revealed)}
          className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
        >
          <EyeIcon className="h-3.5 w-3.5" aria-hidden />
          {revealed ? "Hide the code" : "Preview as sitter"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {revealed
            ? "This is what your sitter sees on booking days."
            : "Entry details unlock one hour before the visit."}
        </p>
      </div>
    );
  }
);

export default GateAccessNoteRow;
