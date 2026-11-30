"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/ride-utils";

export interface PickupPointChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onChange"> {
  label: string;
  walkMinutes: number;
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** A suggested pickup point with the walk time in words. A toggle button. */
const PickupPointChip = React.forwardRef<HTMLButtonElement, PickupPointChipProps>(({ label, walkMinutes, selected, defaultSelected = false, onSelectedChange, className, onClick, ...props }, ref) => {
  const [on, setOn] = useControllable(selected, defaultSelected, onSelectedChange);
  const walk = walkMinutes <= 0 ? "At your location" : `${Math.round(walkMinutes)} min walk`;
  return (
    <button ref={ref} type="button" aria-pressed={on} onClick={(e) => { onClick?.(e); if (!e.defaultPrevented) setOn(!on); }} className={cn("inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-card-foreground", focusRing, className)} {...props}>
      <span>{label}</span><span className={on ? "" : "text-muted-foreground"}>· {walk}</span>
    </button>
  );
});
PickupPointChip.displayName = "PickupPointChip";

export { PickupPointChip };
