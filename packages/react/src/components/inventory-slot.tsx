"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { RARITY, focusRing, useControllable, type Rarity } from "../lib/game-utils";

export interface InventorySlotProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onChange"> {
  /** Item name. Leave out for an empty slot. */
  name?: string;
  rarity?: Rarity;
  quantity?: number;
  icon?: React.ReactNode;
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** An inventory slot with a rarity border. The rarity is in the accessible name. Empty slots are disabled. */
const InventorySlot = React.forwardRef<HTMLButtonElement, InventorySlotProps>(({ name, rarity = "common", quantity, icon, selected, defaultSelected = false, onSelectedChange, className, onClick, ...props }, ref) => {
  const [sel, setSel] = useControllable(selected, defaultSelected, onSelectedChange);
  const empty = !name;
  const r = RARITY[rarity];
  return (
    <button ref={ref} type="button" disabled={empty} aria-pressed={empty ? undefined : sel} aria-label={empty ? "Empty slot" : `${name}, ${r.label.toLowerCase()}${quantity && quantity > 1 ? `, quantity ${quantity}` : ""}`} onClick={(e) => { onClick?.(e); if (!e.defaultPrevented && !empty) setSel(!sel); }} className={cn("relative grid size-16 place-items-center rounded-xl border-2 bg-secondary text-2xl transition-transform active:scale-[0.96] disabled:border-dashed disabled:border-border disabled:opacity-50 motion-reduce:transition-none", empty ? "" : r.border, sel && "ring-2 ring-primary ring-offset-2 ring-offset-background", focusRing, className)} {...props}>
      <span aria-hidden="true">{icon}</span>
      {quantity && quantity > 1 ? <span aria-hidden="true" className="absolute bottom-0.5 right-1 text-[11px] font-bold tabular-nums">×{quantity}</span> : null}
    </button>
  );
});
InventorySlot.displayName = "InventorySlot";

export { InventorySlot };
