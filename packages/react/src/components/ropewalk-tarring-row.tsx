"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RopewalkTarringRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tar vats with the litres left in each. */
  vats: RopewalkVat[];
}

export interface RopewalkVat {
  id: string;
  /** Vat as written, such as Vat 1. */
  label: string;
  /** Litres left. */
  litres: number;
  /** Litres the vat holds. */
  capacity: number;
}

/** A tar vats row. A bar for each vat filled to its litres and the litres written beside it, and a line in words (Tarring 2 vats, 150 of 240 litres). Litres are props from the yard, display only, nothing is advised. */
const RopewalkTarringRow = React.forwardRef<HTMLDivElement, RopewalkTarringRowProps>(({ vats, className, ...props }, ref) => {
  const left = vats.reduce((a, v) => a + v.litres, 0);
  const cap = vats.reduce((a, v) => a + v.capacity, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{vats.map((v) => (<li key={v.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-12 shrink-0">{v.label}</span><span className="h-4 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${v.capacity <= 0 ? 0 : Math.min(100, (v.litres / v.capacity) * 100)}%` }} /></span><span className="shrink-0">{`${v.litres} L`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{vats.length === 0 ? "Tarring none listed" : `Tarring ${vats.length} ${vats.length === 1 ? "vat" : "vats"}, ${left} of ${cap} litres`}</p>
    </div>
  );
});
RopewalkTarringRow.displayName = "RopewalkTarringRow";

export { RopewalkTarringRow };
