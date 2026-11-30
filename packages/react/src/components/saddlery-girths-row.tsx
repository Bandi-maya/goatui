"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SaddleryGirthsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Girth lengths with the count in stock. */
  girths: SaddleryGirth[];
}

export interface SaddleryGirth {
  id: string;
  /** Length as written, such as 48 in. */
  label: string;
  /** Girths in stock. */
  count: number;
}

/** A girth lengths row. A chip for each length with the count in it, solid when in stock and an outline marked none when out, and a line in words (Girths 4 of 5 lengths in stock). Counts are props from the counter, display only, nothing is advised. */
const SaddleryGirthsRow = React.forwardRef<HTMLDivElement, SaddleryGirthsRowProps>(({ girths, className, ...props }, ref) => {
  const n = girths.filter((g) => g.count > 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2 text-xs font-bold tabular-nums">{girths.map((g) => (<li key={g.id} className={cn("flex flex-col items-center rounded-md border-2 border-foreground px-2.5 py-1", g.count > 0 ? "bg-foreground text-background" : "bg-card text-foreground")}><span>{g.label}</span><span className="font-semibold">{g.count > 0 ? g.count : "none"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{girths.length === 0 ? "Girths none listed" : `Girths ${n} of ${girths.length} lengths in stock`}</p>
    </div>
  );
});
SaddleryGirthsRow.displayName = "SaddleryGirthsRow";

export { SaddleryGirthsRow };
