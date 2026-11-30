"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/np-utils";

export interface CauseCategoryTileProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onChange"> {
  label: string;
  icon?: React.ReactNode;
  /** Number of campaigns in this cause. */
  count?: number;
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** A cause filter tile that toggles on and off. */
const CauseCategoryTile = React.forwardRef<HTMLButtonElement, CauseCategoryTileProps>(({ label, icon, count, selected, defaultSelected = false, onSelectedChange, className, onClick, ...props }, ref) => {
  const [sel, setSel] = useControllable(selected, defaultSelected, onSelectedChange);
  return (
    <button ref={ref} type="button" aria-pressed={sel} onClick={(e) => { onClick?.(e); if (!e.defaultPrevented) setSel(!sel); }} className={cn("flex min-h-11 w-32 flex-col items-start gap-1 rounded-2xl border p-3 text-left transition-transform active:scale-[0.97] motion-reduce:transition-none", sel ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-card-foreground", focusRing, className)} {...props}>
      {icon ? <span aria-hidden="true" className="text-xl">{icon}</span> : null}
      <span className="text-sm font-semibold">{label}</span>
      {count !== undefined ? <span className={cn("text-xs", sel ? "opacity-80" : "text-muted-foreground")}>{count} campaigns</span> : null}
    </button>
  );
});
CauseCategoryTile.displayName = "CauseCategoryTile";

export { CauseCategoryTile };
