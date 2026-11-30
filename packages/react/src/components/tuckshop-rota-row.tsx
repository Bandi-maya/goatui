"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TuckshopRotaRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days with the helpers on and the helpers needed. */
  days: TuckshopDay[];
}

export interface TuckshopDay {
  id: string;
  /** Day as written. */
  label: string;
  /** Helpers on the rota. */
  have: number;
  /** Helpers needed. */
  need: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A helper rota row. A cell for each day with the helpers on over the helpers needed, the word covered with a tick or short with a dashed outline, and a line in words (Rota 5 days, 4 covered, 1 short). Counts are props from the desk, nothing is advised. */
const TuckshopRotaRow = React.forwardRef<HTMLDivElement, TuckshopRotaRowProps>(({ days, className, ...props }, ref) => {
  const short = days.filter((d) => d.have < d.need).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{days.map((d) => (<li key={d.id} className={cn("flex min-w-14 flex-col items-center gap-0.5 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold tabular-nums", d.have < d.need ? "border-dashed text-foreground" : "bg-foreground text-background")}><span>{d.label}</span><span>{`${d.have}/${d.need}`}</span><span className="flex items-center gap-0.5">{d.have < d.need ? "short" : <><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> covered</>}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{days.length === 0 ? "Rota none listed" : `Rota ${plural(days.length, "day")}, ${days.length - short} covered, ${short} short`}</p>
    </div>
  );
});
TuckshopRotaRow.displayName = "TuckshopRotaRow";

export { TuckshopRotaRow };
