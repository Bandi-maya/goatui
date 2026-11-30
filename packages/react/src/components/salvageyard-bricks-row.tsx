"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalvageyardBricksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Brick pallets by type. */
  types: SalvageyardBrick[];
}

export interface SalvageyardBrick {
  id: string;
  /** Brick type as written. */
  label: string;
  /** Pallets in the yard. */
  pallets: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A brick pallets row. One line for each brick type with a small pallet square for each pallet up to eight and the count at the right, and a line in words (Bricks 6 pallets, Red 3, Yellow 2, Grey 1). Counts are props from the desk, nothing is advised. */
const SalvageyardBricksRow = React.forwardRef<HTMLDivElement, SalvageyardBricksRowProps>(({ types, className, ...props }, ref) => {
  const total = types.reduce((a, t) => a + t.pallets, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{types.map((t) => (<li key={t.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-16 shrink-0">{t.label}</span><span className="flex flex-1 gap-1">{Array.from({ length: Math.min(t.pallets, 8) }, (_, i) => (<span key={i} className="h-4 w-5 rounded-md border-2 border-foreground bg-card" />))}</span><span className="w-6 text-right tabular-nums">{t.pallets}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Bricks ${plural(total, "pallet")}, ${types.map((t) => `${t.label} ${t.pallets}`).join(", ")}`}</p>
    </div>
  );
});
SalvageyardBricksRow.displayName = "SalvageyardBricksRow";

export { SalvageyardBricksRow };
