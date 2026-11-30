"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type BloomState = "blooming" | "ending" | "soon";

export interface ForagePlant {
  /** Plant name. */
  name: string;
  /** Bloom state. */
  bloom: BloomState;
}

export interface HiveForageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Apiary or yard name. */
  yard: string;
  /** Hives at this location. */
  hives: number;
  /** Plants within flying range. */
  plants: ForagePlant[];
  /** Flying range text, for example 3 km. */
  range: string;
}

const B: Record<BloomState, { word: string; cls: string }> = {
  blooming: { word: "In bloom", cls: "border-success" },
  ending: { word: "Ending", cls: "border-warning" },
  soon: { word: "Not yet", cls: "border-dashed border-border" },
};

/** A hive location and forage row. Yard, hive count and flying range, and one small card per plant with its bloom state in words (In bloom, Ending, Not yet). A line says how many plants are in bloom now. */
const HiveForageRow = React.forwardRef<HTMLDivElement, HiveForageRowProps>(({ yard, hives, plants, range, className, ...props }, ref) => {
  const on = plants.filter((p) => p.bloom === "blooming").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", on > 0 ? "border-success" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{yard}</p><p className="text-xs text-muted-foreground">{hives} {hives === 1 ? "hive" : "hives"}, range {range}</p></div>
      <ul className="mt-2 grid grid-cols-2 gap-1.5">{plants.map((p) => <li key={p.name} className={cn("min-w-0 rounded-md border-2 px-2 py-1", B[p.bloom].cls)}><p className="break-words text-xs font-semibold text-foreground">{p.name}</p><p className="text-[11px] text-muted-foreground">{B[p.bloom].word}</p></li>)}</ul>
      <p role="status" className="mt-1.5 text-xs font-semibold text-foreground">{on} of {plants.length} in bloom now</p>
    </div>
  );
});
HiveForageRow.displayName = "HiveForageRow";

export { HiveForageRow };
