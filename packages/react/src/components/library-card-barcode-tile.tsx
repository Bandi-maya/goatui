"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Your library card as a scannable block, so the paper card can stay home. */
export interface LibraryCardBarcodeTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  memberName?: string;
  cardNumber?: string;
}

const BARS = [3, 1, 2, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 2, 1, 4, 1, 3, 2];

export const LibraryCardBarcodeTile = React.forwardRef<HTMLDivElement, LibraryCardBarcodeTileProps>(
  function LibraryCardBarcodeTile(
    { className, memberName = "Sample Reader", cardNumber = "2144 0087 3315", ...props },
    ref
  ) {
    const [bright, setBright] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{memberName}</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
            Sample Public Library
          </span>
        </div>
        <div
          role="img"
          aria-label={`Library card barcode for card ${cardNumber}`}
          className={cn(
            "mt-2 flex h-14 items-stretch justify-center gap-[2px] rounded-md bg-background p-2",
            bright && "ring-2 ring-primary"
          )}
        >
          {BARS.map((w, i) => (
            <span key={i} className="block bg-foreground" style={{ width: `${w}px` }} />
          ))}
        </div>
        <p className="mt-1.5 text-center text-xs font-semibold tabular-nums tracking-widest text-foreground">
          {cardNumber}
        </p>
        <button
          type="button"
          aria-pressed={bright}
          onClick={() => setBright(!bright)}
          className={cn(
            "mt-2 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
            bright
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-transparent text-foreground"
          )}
        >
          {bright ? "Brightness up" : "Brighten to scan"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {bright ? "Hold it under the self-checkout scanner." : "Tap brighten at the self-checkout."}
        </p>
      </div>
    );
  }
);

export default LibraryCardBarcodeTile;
