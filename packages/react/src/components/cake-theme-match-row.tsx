"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Send the invite or a swatch; the icing matches the theme. */
export interface CakeThemeMatchRowProps extends React.HTMLAttributes<HTMLDivElement> {
  colour?: string;
  source?: string;
  note?: string;
}

export const CakeThemeMatchRow = React.forwardRef<HTMLDivElement, CakeThemeMatchRowProps>(
  function CakeThemeMatchRow(
    {
      className,
      colour = "sage green",
      source = "the invitation",
      note = "send the invite or a swatch and we match the icing to the theme",
      ...props
    },
    ref
  ) {
    const [sent, setSent] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Match the theme</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            colour matched
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note.charAt(0).toUpperCase() + note.slice(1)}.
        </p>
        <button
          type="button"
          aria-pressed={sent}
          onClick={() => setSent((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            sent ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {sent ? "Invite sent" : "Send the invite"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {sent
            ? "Received. The icing will match the " + colour + " on " + source + "."
            : "A photo of the invite is enough; we mix to the swatch, not the screen."}
        </p>
      </div>
    );
  }
);

export default CakeThemeMatchRow;
