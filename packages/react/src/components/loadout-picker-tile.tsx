"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/game-utils";

export interface LoadoutPickerTileProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onChange"> {
  name: string;
  /** Items in the loadout, for example "Rifle", "Smoke grenade". */
  items: readonly string[];
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** A loadout tile that toggles on when equipped. */
const LoadoutPickerTile = React.forwardRef<HTMLButtonElement, LoadoutPickerTileProps>(({ name, items, selected, defaultSelected = false, onSelectedChange, className, onClick, ...props }, ref) => {
  const [sel, setSel] = useControllable(selected, defaultSelected, onSelectedChange);
  return (
    <button ref={ref} type="button" aria-pressed={sel} aria-label={`${name} loadout${sel ? ", equipped" : ""}`} onClick={(e) => { onClick?.(e); if (!e.defaultPrevented) setSel(!sel); }} className={cn("w-48 rounded-2xl border-2 p-3 text-left transition-transform active:scale-[0.97] motion-reduce:transition-none", sel ? "border-primary bg-secondary" : "border-border bg-card", "text-card-foreground", focusRing, className)} {...props}>
      <span aria-hidden="true" className="flex items-center justify-between"><strong className="text-sm">{name}</strong>{sel ? <span className="text-[11px] font-bold text-primary">Equipped</span> : null}</span>
      <ul aria-hidden="true" className="mt-2 space-y-0.5 text-xs text-muted-foreground">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </button>
  );
});
LoadoutPickerTile.displayName = "LoadoutPickerTile";

export { LoadoutPickerTile };
