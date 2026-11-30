"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AquariumshopTankwallRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Shop tanks in order with their state. */
  tanks: AquariumshopTank[];
  /** Tanks per row. Defaults to 4. */
  columns?: number;
}

export interface AquariumshopTank {
  id: string;
  /** Tank as written, such as A1. */
  label: string;
  /** State of the tank. */
  state: "stocked" | "empty" | "cleaning";
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A shop tank wall row. A grid of tank tiles, solid for stocked, an outline for empty and a heavy outline for cleaning, each with its label and word, and a line in words (Tankwall 6 tanks, 3 stocked, 2 empty, 1 cleaning). States are props from the counter, nothing is advised. */
const AquariumshopTankwallRow = React.forwardRef<HTMLDivElement, AquariumshopTankwallRowProps>(({ tanks, columns = 4, className, ...props }, ref) => {
  const c = (s: AquariumshopTank["state"]) => tanks.filter((t) => t.state === s).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))` }}>{tanks.map((t) => (<li key={t.id} className={cn("flex h-12 flex-col items-center justify-center rounded-md border-2 border-foreground text-xs font-bold", t.state === "stocked" ? "bg-foreground text-background" : "bg-card text-foreground", t.state === "cleaning" && "border-4")}><span>{t.label}</span><span className="text-[10px] font-semibold">{t.state}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{tanks.length === 0 ? "Tankwall none listed" : `Tankwall ${plural(tanks.length, "tank")}, ${c("stocked")} stocked, ${c("empty")} empty, ${c("cleaning")} cleaning`}</p>
    </div>
  );
});
AquariumshopTankwallRow.displayName = "AquariumshopTankwallRow";

export { AquariumshopTankwallRow };
