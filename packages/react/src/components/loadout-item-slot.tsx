"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface LoadoutItemSlotProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "onSelect"> {
  item?: string;
  kind?: string;
  rarity?: "common" | "rare" | "epic" | "legendary";
  keybind?: string;
  equipped?: boolean;
  onSelect?: () => void;
}

const RARITY_RING = {
  common: "border-border",
  rare: "border-info/50",
  epic: "border-primary/60",
  legendary: "border-warning/60",
} as const;

/** Loadout item slot: rarity-ringed item tile with keybind and equipped state. */
export const LoadoutItemSlot = React.forwardRef<HTMLButtonElement, LoadoutItemSlotProps>(function LoadoutItemSlot(
  { className, item = "Vandal", kind = "Rifle", rarity = "epic", keybind = "1", equipped = false, onSelect, ...props }, ref
) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      aria-pressed={equipped}
      className={cn(
        "relative w-full max-w-[96px] rounded-xl border-2 bg-card p-2.5 text-left transition-colors",
        RARITY_RING[rarity],
        equipped && "bg-primary/5",
        FOCUS_RING, className
      )}
      {...props}
    >
      <span className="absolute right-1.5 top-1.5 rounded bg-muted px-1 py-0.5 text-[9px] font-semibold tabular-nums text-muted-foreground">{keybind}</span>
      <span className="flex size-9 items-center justify-center rounded-lg bg-muted" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="size-5 fill-muted-foreground"><path d="M3 11h13l5 3-2 2H9l-6-5z" /></svg>
      </span>
      <p className="mt-1.5 break-words text-xs font-medium leading-tight text-foreground">{item}</p>
      <p className="break-words text-[10px] capitalize text-muted-foreground">{kind}</p>
      {equipped && <span className="mt-1 inline-block rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-medium text-primary">Equipped</span>}
    </button>
  );
});
