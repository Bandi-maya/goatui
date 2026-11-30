"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalvageyardAgeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Age bands with item counts, oldest first. */
  bands: SalvageyardBand[];
}

export interface SalvageyardBand {
  id: string;
  /** Band as written. */
  label: string;
  /** Items in the band. */
  count: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** An item age bands row. A line with a stop for each band, oldest first, with the count over it and the band name under it, and a line in words (Age pre 1900 4, 1900 to 1950 9, after 1950 3, 16 items). Counts are props from the desk, nothing is advised. */
const SalvageyardAgeRow = React.forwardRef<HTMLDivElement, SalvageyardAgeRowProps>(({ bands, className, ...props }, ref) => {
  const total = bands.reduce((a, b) => a + b.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="relative flex justify-between"><span className="absolute inset-x-4 top-[1.6rem] h-0.5 bg-foreground" />{bands.map((b) => (<li key={b.id} className="relative flex flex-col items-center gap-1 text-xs font-semibold text-foreground"><span className="font-bold tabular-nums">{b.count}</span><span className="h-3 w-3 rounded-md border-2 border-foreground bg-card" /><span>{b.label}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Age ${bands.map((b) => `${b.label} ${b.count}`).join(", ")}, ${plural(total, "item")}`}</p>
    </div>
  );
});
SalvageyardAgeRow.displayName = "SalvageyardAgeRow";

export { SalvageyardAgeRow };
