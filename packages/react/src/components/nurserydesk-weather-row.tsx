"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NurserydeskWeatherRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Weather names on the board. */
  kinds: string[];
  /** Index of the weather chosen for today. */
  chosen: number;
}


/** A weather board row. A chip for each weather on the board, the chosen one solid with a tick and the rest outlined, and a line in words (Weather Rain, 3 of 4, or Weather none chosen). The chosen index is a prop from the desk, nothing is advised. */
const NurserydeskWeatherRow = React.forwardRef<HTMLDivElement, NurserydeskWeatherRowProps>(({ kinds, chosen, className, ...props }, ref) => {
  const ok = chosen >= 0 && chosen < kinds.length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{kinds.map((k, i) => (<li key={k} className={cn("inline-flex items-center gap-1 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold", i === chosen ? "bg-foreground text-card" : "border-dashed text-foreground")}>{i === chosen ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{k}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{ok ? `Weather ${kinds[chosen]}, ${chosen + 1} of ${kinds.length}` : "Weather none chosen"}</p>
    </div>
  );
});
NurserydeskWeatherRow.displayName = "NurserydeskWeatherRow";

export { NurserydeskWeatherRow };
