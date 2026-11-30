"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairdresserShadesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tubes in the mix with their grams. */
  tubes: HairdresserShade[];
}

export interface HairdresserShade {
  id: string;
  /** Tube as written. */
  label: string;
  /** Grams in the mix. */
  grams: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A colour mix row. One bar split by grams with a number in each part, and a key under it with the number, the tube and the grams, and a line in words (Shades 3 tubes, 60 g in all). Grams are props from the desk, nothing is advised. */
const HairdresserShadesRow = React.forwardRef<HTMLDivElement, HairdresserShadesRowProps>(({ tubes, className, ...props }, ref) => {
  const total = Math.round(tubes.reduce((a, t) => a + t.grams, 0) * 10) / 10;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-7 overflow-hidden rounded-md border-2 border-foreground text-xs font-bold">{tubes.map((t, i) => (<span key={t.id} className={cn("flex items-center justify-center", i > 0 && "border-l-2 border-foreground", i % 2 === 0 ? "bg-foreground text-background" : "bg-card text-foreground")} style={{ width: `${total === 0 ? 0 : (t.grams / total) * 100}%` }}>{i + 1}</span>))}</div>
      <ol aria-hidden className="mt-1.5 flex flex-col gap-0.5 text-xs font-bold tabular-nums text-foreground">{tubes.map((t, i) => (<li key={t.id} className="flex justify-between"><span>{`${i + 1} ${t.label}`}</span><span>{`${t.grams} g`}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{tubes.length === 0 ? "Shades none in the mix" : `Shades ${plural(tubes.length, "tube")}, ${total} g in all`}</p>
    </div>
  );
});
HairdresserShadesRow.displayName = "HairdresserShadesRow";

export { HairdresserShadesRow };
