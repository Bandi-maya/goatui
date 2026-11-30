"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakerycounterFlourRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Flour sacks in the store by type. */
  sacks: BakerycounterSack[];
}

export interface BakerycounterSack {
  id: string;
  /** Flour type as written. */
  label: string;
  /** Kilograms in store. */
  kg: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A flour store row. A sack shape for each flour type with the name and the kilograms, and a line in words (Flour 3 types, 75 kg in all). Weights are props from the desk, nothing is advised. */
const BakerycounterFlourRow = React.forwardRef<HTMLDivElement, BakerycounterFlourRowProps>(({ sacks, className, ...props }, ref) => {
  const total = Math.round(sacks.reduce((a, s) => a + s.kg, 0) * 10) / 10;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{sacks.map((s) => (<li key={s.id} className="flex items-center gap-2 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold tabular-nums text-foreground"><svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M8 3h8l-1 4 4 4v9H5v-9l4-4z" /><path d="M8 3h8" strokeLinecap="round" /></svg><span className="flex flex-col"><span>{s.label}</span><span>{`${s.kg} kg`}</span></span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sacks.length === 0 ? "Flour none in store" : `Flour ${plural(sacks.length, "type")}, ${total} kg in all`}</p>
    </div>
  );
});
BakerycounterFlourRow.displayName = "BakerycounterFlourRow";

export { BakerycounterFlourRow };
