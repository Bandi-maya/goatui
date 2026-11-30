"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AquariumshopPlantsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Plant types with bunches in stock. */
  types: AquariumshopPlant[];
}

export interface AquariumshopPlant {
  id: string;
  /** Type as written, such as Java fern. */
  label: string;
  /** Bunches in stock. */
  bunches: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A plants stock row. A stack of leaf marks for each type with the count over it and the most stocked type solid, and a line in words (Plants 3 types, 18 bunches, most Java fern). Counts are props from the counter, display only, nothing is advised. */
const AquariumshopPlantsRow = React.forwardRef<HTMLDivElement, AquariumshopPlantsRowProps>(({ types, className, ...props }, ref) => {
  const top = Math.max(0, ...types.map((t) => t.bunches));
  const total = types.reduce((a, t) => a + t.bunches, 0);
  const most = types.find((t) => t.bunches === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-3 text-xs font-bold tabular-nums text-foreground">{types.map((t) => (<li key={t.id} className="flex flex-1 flex-col items-center gap-1"><span>{t.bunches}</span><span className="flex min-h-[3rem] flex-col-reverse gap-0.5">{Array.from({ length: Math.min(t.bunches, 8) }, (_, i) => (<span key={i} className={cn("h-2 w-8 rounded-t-full border-2 border-foreground", t === most ? "bg-foreground" : "bg-card")} />))}</span><span className="text-center">{t.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{types.length === 0 || !most || total === 0 ? "Plants none in stock" : `Plants ${plural(types.length, "type")}, ${plural(total, "bunch").replace("bunchs", "bunches")}, most ${most.label}`}</p>
    </div>
  );
});
AquariumshopPlantsRow.displayName = "AquariumshopPlantsRow";

export { AquariumshopPlantsRow };
