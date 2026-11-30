"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HatshopFeltsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Felt stock by type. */
  felts: HatshopFelt[];
}

export interface HatshopFelt {
  id: string;
  /** Felt as written. */
  label: string;
  /** Metres in stock. */
  metres: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A felt stock row. One line for each type with a bar sized by its length and the metres at the right, and a line in words (Felts 3 types, 12.5 m in all). Lengths are props from the desk, nothing is advised. */
const HatshopFeltsRow = React.forwardRef<HTMLDivElement, HatshopFeltsRowProps>(({ felts, className, ...props }, ref) => {
  const max = Math.max(0.1, ...felts.map((f) => f.metres));
  const total = felts.reduce((a, f) => a + f.metres, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{felts.map((f) => (<li key={f.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-16 shrink-0">{f.label}</span><span className="flex-1"><span className="block h-2 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(f.metres / max) * 100}%` }} /></span><span className="w-12 text-right tabular-nums">{`${f.metres.toFixed(1)} m`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Felts ${plural(felts.length, "type")}, ${total.toFixed(1)} m in all`}</p>
    </div>
  );
});
HatshopFeltsRow.displayName = "HatshopFeltsRow";

export { HatshopFeltsRow };
