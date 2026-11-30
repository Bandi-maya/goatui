"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card } from "../lib/status-kit";

export interface CarbonFootprintTileProps {
  /** Current period total. */
  value: number;
  unit?: string;
  label?: string;
  period?: string;
  /** Earlier values, oldest first, for the trend line and change. The last entry is the previous period. */
  history?: readonly number[];
  className?: string;
}

/** Footprint for a period with change against the previous one. Lower is better, and the change is written ("down 8 percent"). */
function CarbonFootprintTile({ value, unit = "kg CO2e", label = "Carbon footprint", period, history = [], className }: CarbonFootprintTileProps) {
  const prev = history.length ? history[history.length - 1] : undefined;
  const change = prev && prev > 0 ? Math.round(((value - prev) / prev) * 100) : undefined;
  const pts = [...history, value];
  const max = Math.max(...pts, 1), min = Math.min(...pts, 0);
  const d = pts.map((v, i) => `${pts.length === 1 ? 50 : (i / (pts.length - 1)) * 100},${28 - ((v - min) / (max - min || 1)) * 26}`).join(" ");
  return (
    <div className={cn(card, "w-full max-w-xs", className)}>
      <p className="text-xs text-muted-foreground">{label}{period ? `, ${period}` : ""}</p>
      <p className="text-3xl font-semibold tabular-nums text-foreground">{value.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">{unit}</span></p>
      {pts.length > 1 && <svg aria-hidden viewBox="0 0 100 30" preserveAspectRatio="none" className="my-2 h-8 w-full"><polyline points={d} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" className="stroke-primary" /></svg>}
      {change !== undefined && <p className={cn("text-sm font-medium", change <= 0 ? "text-success" : "text-destructive")}>{change === 0 ? "No change" : `${change < 0 ? "Down" : "Up"} ${Math.abs(change)} percent`} <span className="font-normal text-muted-foreground">on last period{change > 0 ? ", worse" : change < 0 ? ", better" : ""}</span></p>}
    </div>
  );
}

export { CarbonFootprintTile };
