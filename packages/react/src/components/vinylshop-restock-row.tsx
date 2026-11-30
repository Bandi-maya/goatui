"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VinylshopRestockRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Aisles with whether each is restocked. */
  aisles: VinylshopAisle[];
}

export interface VinylshopAisle {
  id: string;
  /** Aisle as written. */
  label: string;
  /** True when the aisle is restocked. */
  done: boolean;
}

/** A restock row. A line for each aisle with a tick and the word done or an empty box and the word waiting, and a line in words (Restock 3 of 5 aisles done). States are props from the counter, display only, nothing is advised. */
const VinylshopRestockRow = React.forwardRef<HTMLDivElement, VinylshopRestockRowProps>(({ aisles, className, ...props }, ref) => {
  const n = aisles.filter((a) => a.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{aisles.map((a) => (<li key={a.id} className="flex items-center gap-2 text-xs font-bold text-foreground"><span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-foreground", a.done ? "bg-foreground text-background" : "bg-card")}>{a.done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span><span>{a.label}</span><span className="ml-auto font-semibold">{a.done ? "done" : "waiting"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{aisles.length === 0 ? "Restock none listed" : `Restock ${n} of ${aisles.length} aisles done`}</p>
    </div>
  );
});
VinylshopRestockRow.displayName = "VinylshopRestockRow";

export { VinylshopRestockRow };
