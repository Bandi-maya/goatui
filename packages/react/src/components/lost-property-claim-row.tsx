"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Something in lost property looks like yours: claim it and collect at the desk. */
export interface LostPropertyClaimRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClaim"> {
  itemLabel?: string;
  foundLabel?: string;
  deskLabel?: string;
  onClaim?: () => void;
}

export const LostPropertyClaimRow = React.forwardRef<HTMLDivElement, LostPropertyClaimRowProps>(
  function LostPropertyClaimRow(
    {
      className,
      itemLabel = "Blue water bottle, name tape inside",
      foundLabel = "Found in the gym, Tuesday",
      deskLabel = "front desk",
      onClaim,
      ...props
    },
    ref
  ) {
    const [claimed, setClaimed] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Lost property</p>
          <span className="shrink-0 rounded-full bg-warning/10 px-2 py-0.5 text-xs text-warning">
            Unclaimed
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{itemLabel}</p>
        <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{foundLabel}</p>
        <button
          type="button"
          onClick={() => {
            setClaimed(true);
            onClaim?.();
          }}
          disabled={claimed}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {claimed ? "Claimed" : "This is ours"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {claimed
            ? `Held at the ${deskLabel} under your name until Friday.`
            : "Claim it and the office holds it for pickup."}
        </p>
      </div>
    );
  }
);

export default LostPropertyClaimRow;
