"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Which buttons go on the finished garment. */
export interface StitchButtonChoiceRowProps extends React.HTMLAttributes<HTMLDivElement> {
  buttons?: string[];
  /** Pre-picked button for demos; null starts unpicked. */
  initialButton?: string | null;
  note?: string;
}

export const StitchButtonChoiceRow = React.forwardRef<HTMLDivElement, StitchButtonChoiceRowProps>(
  function StitchButtonChoiceRow(
    {
      className,
      buttons = ["Horn", "Brass", "Mother of pearl"],
      initialButton = "Horn",
      note = "sewn on by hand with a shank, spares in the seam",
      ...props
    },
    ref
  ) {
    const [button, setButton] = React.useState<string | null>(initialButton);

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
          <p className="text-sm font-medium text-foreground">Buttons</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            spares included
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Every button {note}.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {buttons.map((b) => (
            <button
              key={b}
              type="button"
              aria-pressed={button === b}
              onClick={() => setButton(b)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                button === b ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {b}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {button !== null
            ? button + ": two spares sewn into the inside seam."
            : "Pick a button; the tin comes out for you to handle."}
        </p>
      </div>
    );
  }
);

export default StitchButtonChoiceRow;
