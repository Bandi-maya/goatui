"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlasshouseThermometersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Thermometer entries, each with its count. */
  thermometers: GlasshouseThermometer[];
}

export interface GlasshouseThermometer {
  id: string;
  /** Thermometer type as written, such as Max-min. */
  label: string;
  /** Thermometers in stock. */
  stock: number;
}

/** A thermometers row. A bar for each thermometer type, drawn across and as long as its count with the name beside it, the largest solid, and a line in words (Thermometers 3 types, 7 thermometers, most Max-min). Counts are props from the bench, display only, nothing is advised. */
const GlasshouseThermometersRow = React.forwardRef<HTMLDivElement, GlasshouseThermometersRowProps>(({thermometers, className, ...props }, ref) => {
  const total = thermometers.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...thermometers.map((x) => x.stock));
  const most = thermometers.find((x) => x.stock === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">{thermometers.map((x) => (<li key={x.id} className="flex items-center gap-2"><span className="w-20 shrink-0 truncate">{x.label}</span><span className={cn("block h-4 rounded-sm border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} style={{ width: `${Math.max(8, top ? (x.stock / top) * 60 : 8)}%` }} /><span className="ml-auto">{x.stock}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{thermometers.length === 0 || !most || total === 0 ? "Thermometers none in stock" : `Thermometers ${thermometers.length} ${thermometers.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "thermometer" : "thermometers"}, most ${most.label}`}</p>
    </div>
  );
});
GlasshouseThermometersRow.displayName = "GlasshouseThermometersRow";

export { GlasshouseThermometersRow };
