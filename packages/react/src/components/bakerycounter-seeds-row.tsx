"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakerycounterSeedsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Topping seed jars with their fill level. */
  jars: BakerycounterJar[];
  /** Levels at or under this percentage are marked low. Defaults to 25. */
  low?: number;
}

export interface BakerycounterJar {
  id: string;
  /** Seed as written. */
  label: string;
  /** Fill level as a percentage. */
  level: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A topping seeds row. A jar shape for each seed filled to its level with the percentage under it, dashed with the word low at or under the low mark, and a line in words (Seeds 3 jars, 1 low). Levels are props from the desk, nothing is advised. */
const BakerycounterSeedsRow = React.forwardRef<HTMLDivElement, BakerycounterSeedsRowProps>(({ jars, low = 25, className, ...props }, ref) => {
  const nLow = jars.filter((j) => j.level <= low).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-3">{jars.map((j) => (<li key={j.id} className="flex flex-col items-center gap-1 text-xs font-bold tabular-nums text-foreground"><span className={"flex h-12 w-8 flex-col justify-end overflow-hidden rounded-md border-2 border-foreground"}><span className="block bg-foreground" style={{ height: `${Math.min(100, Math.max(0, j.level))}%` }} /></span><span>{j.label}</span><span>{j.level <= low ? `${j.level}% low` : `${j.level}%`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{jars.length === 0 ? "Seeds none listed" : `Seeds ${plural(jars.length, "jar")}, ${nLow} low`}</p>
    </div>
  );
});
BakerycounterSeedsRow.displayName = "BakerycounterSeedsRow";

export { BakerycounterSeedsRow };
