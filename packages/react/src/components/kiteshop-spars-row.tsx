"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KiteshopSparsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Spar materials with the spars in stock. */
  materials: KiteshopSpar[];
}

export interface KiteshopSpar {
  id: string;
  /** Material as written, such as Carbon. */
  label: string;
  /** Spars in stock. */
  spars: number;
}

/** A spars by material row. An upright stick for each material with its height following the count, the largest solid, and a line in words (Spars 3 materials, 40 spars, most Carbon). Counts are props from the counter, display only, nothing is advised. */
const KiteshopSparsRow = React.forwardRef<HTMLDivElement, KiteshopSparsRowProps>(({ materials, className, ...props }, ref) => {
  const total = materials.reduce((a, m) => a + m.spars, 0);
  const top = Math.max(0, ...materials.map((m) => m.spars));
  const most = materials.find((m) => m.spars === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{materials.map((m) => (<li key={m.id} className="flex flex-col items-center gap-1"><span>{m.spars}</span><span className={cn("block w-3 rounded-full border-2 border-foreground", m === most ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(8, top ? (m.spars / top) * 56 : 8)}px` }} /><span>{m.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{materials.length === 0 || !most || total === 0 ? "Spars none in stock" : `Spars ${materials.length} ${materials.length === 1 ? "material" : "materials"}, ${total} ${total === 1 ? "spar" : "spars"}, most ${most.label}`}</p>
    </div>
  );
});
KiteshopSparsRow.displayName = "KiteshopSparsRow";

export { KiteshopSparsRow };
