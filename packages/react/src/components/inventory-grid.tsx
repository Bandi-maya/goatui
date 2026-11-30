"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type Rarity = "common" | "rare" | "epic";
export interface InventoryItem { id: string; name: string; qty?: number; rarity?: Rarity; symbol?: React.ReactNode }
export interface InventoryGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: readonly InventoryItem[];
  /** Total slots. Empty ones are drawn. */
  slots?: number;
  columns?: number;
  selectedId?: string | null;
  onItemSelect?: (id: string | null) => void;
}

/** Slot grid with stack counts. Rarity is a border weight plus a letter, not a colour. Arrow keys move between slots. */
const InventoryGrid = React.forwardRef<HTMLDivElement, InventoryGridProps>(({ items, slots = 20, columns = 5, selectedId, onItemSelect, className, ...props }, ref) => {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const total = Math.max(slots, items.length);
  const key = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" ? columns : e.key === "ArrowUp" ? -columns : 0;
    if (!d) return; e.preventDefault(); refs.current[Math.min(Math.max(i + d, 0), items.length - 1)]?.focus();
  };
  const w: Record<Rarity, string> = { common: "border", rare: "border-2", epic: "border-4" };
  return (
    <div ref={ref} role="listbox" aria-label="Inventory" className={cn("grid gap-1.5 rounded-md border border-border bg-card p-2", className)} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }} {...props}>
      {Array.from({ length: total }, (_, i) => { const it = items[i];
        if (!it) return <div key={"e" + i} aria-hidden className="aspect-square rounded-md border border-dashed border-border bg-muted/40" />;
        const on = selectedId === it.id, r = it.rarity ?? "common";
        return <button key={it.id} ref={(el) => { refs.current[i] = el; }} type="button" role="option" aria-selected={on} aria-label={`${it.name}${it.qty && it.qty > 1 ? `, ${it.qty}` : ""}, ${r}`} onKeyDown={(e) => key(e, i)} onClick={() => onItemSelect?.(on ? null : it.id)} className={cn("relative aspect-square rounded-md border-foreground/60 bg-background text-lg font-semibold text-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", w[r], on && "bg-muted ring-2 ring-ring")}>
          <span aria-hidden>{it.symbol ?? it.name[0]}</span>
          {it.qty != null && it.qty > 1 && <span aria-hidden className="absolute bottom-0.5 right-1 text-[11px] tabular-nums">{it.qty}</span>}
          {r !== "common" && <span aria-hidden className="absolute left-1 top-0.5 text-[10px] uppercase">{r[0]}</span>}
        </button>; })}
    </div>
  );
});
InventoryGrid.displayName = "InventoryGrid";

export { InventoryGrid };
