"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Let eligible guests book without waiting for a reply. */
export interface InstantBookToggleRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  requirementLabel?: string;
  onChange?: (on: boolean) => void;
}

export const InstantBookToggleRow = React.forwardRef<HTMLDivElement, InstantBookToggleRowProps>(
  function InstantBookToggleRow(
    {
      className,
      requirementLabel = "Guests need a verified ID and a positive review",
      onChange,
      ...props
    },
    ref
  ) {
    const [on, setOn] = React.useState(true);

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
          <p className="text-sm font-medium text-foreground">Instant book</p>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-label="Instant book"
            onClick={() => {
              setOn(!on);
              onChange?.(!on);
            }}
            className={cn(
              "relative h-5 w-9 rounded-full transition-colors",
              on ? "bg-primary" : "bg-muted"
            )}
          >
            <span
              className={cn(
                "absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-primary-foreground transition-transform",
                on && "translate-x-4"
              )}
            />
          </button>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{requirementLabel}.</p>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {on
            ? "On. Eligible guests book without asking first."
            : "Off. You review each request before it confirms."}
        </p>
      </div>
    );
  }
);

export default InstantBookToggleRow;
