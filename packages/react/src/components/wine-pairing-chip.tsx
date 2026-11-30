"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface WinePairingChipProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "title" | "onSelect"> {
  /** Wine name, e.g. "Pinot Noir". */
  wine?: string;
  /** Pairing note, e.g. "cuts the richness". */
  note?: string;
  selected?: boolean;
  onSelect?: (selected: boolean) => void;
}

/** Wine pairing chip: a suggested wine for the dish, toggled to add it to the order. */
export const WinePairingChip = React.forwardRef<HTMLButtonElement, WinePairingChipProps>(function WinePairingChip(
  { className, wine, note, selected = false, onSelect, ...props }, ref
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect?.(!selected)}
      className={cn(
        "inline-flex max-w-full flex-wrap items-baseline gap-x-1.5 rounded-full border px-3 py-1 text-left transition-colors duration-150 ease-out motion-reduce:transition-none",
        selected ? "border-primary bg-primary/10" : "border-border bg-card",
        FOCUS_RING,
        className
      )}
      {...props}
    >
      <span className={cn("text-xs font-medium", selected ? "text-primary" : "text-foreground")}>{wine}</span>
      {note && <span className="text-[11px] text-muted-foreground">{note}</span>}
    </button>
  );
});
