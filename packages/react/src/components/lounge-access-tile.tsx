"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Your lounge pass: which lounge, until when, and whether a guest gets in. */
export interface LoungeAccessTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSave"> {
  loungeName?: string;
  entryUntilLabel?: string;
  guestAllowed?: boolean;
  onSave?: () => void;
}

export const LoungeAccessTile = React.forwardRef<HTMLDivElement, LoungeAccessTileProps>(
  function LoungeAccessTile(
    {
      className,
      loungeName = "Horizon Lounge, near gate 22",
      entryUntilLabel = "9:40 AM",
      guestAllowed = false,
      onSave,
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
          <p className="text-sm font-medium text-foreground">Lounge pass</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium",
              guestAllowed ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {guestAllowed ? "Guest welcome" : "You only"}
          </span>
        </div>
        <p className="mt-1 text-sm text-foreground">{loungeName}</p>
        <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
          Entry until {entryUntilLabel}; show this pass at the desk.
        </p>
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => {
            setSaved(!saved);
            onSave?.();
          }}
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
            saved
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-transparent text-foreground"
          )}
        >
          {saved ? "Saved for offline" : "Save for offline"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {saved ? "Works without signal in the terminal." : "Needs signal to load."}
        </p>
      </div>
    );
  }
);

export default LoungeAccessTile;
