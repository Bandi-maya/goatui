"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HatshopBrimsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Brim widths offered. */
  widths: HatshopBrim[];
}

export interface HatshopBrim {
  id: string;
  /** Brim width in centimetres. */
  cm: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A brim widths row. A chip for each width in centimetres with a flat bar sized by the width, and a line in words (Brims 4 widths, 5 to 9 cm). Widths are props from the desk, nothing is advised. */
const HatshopBrimsRow = React.forwardRef<HTMLDivElement, HatshopBrimsRowProps>(({ widths, className, ...props }, ref) => {
  const lo = Math.min(...widths.map((w) => w.cm));
  const hi = Math.max(...widths.map((w) => w.cm));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-3">{widths.map((w) => (<li key={w.id} className="flex flex-col items-center gap-1 text-xs font-bold tabular-nums text-foreground"><span className="block h-2 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${Math.max(12, w.cm * 4)}px` }} /><span>{`${w.cm} cm`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{widths.length === 0 ? "Brims none offered" : `Brims ${plural(widths.length, "width")}, ${lo} to ${hi} cm`}</p>
    </div>
  );
});
HatshopBrimsRow.displayName = "HatshopBrimsRow";

export { HatshopBrimsRow };
