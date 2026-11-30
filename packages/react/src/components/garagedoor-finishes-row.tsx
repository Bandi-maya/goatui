"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GaragedoorFinishesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Finishes offered. */
  finishes: GaragedoorFinish[];
  /** Id of the finish picked. */
  picked?: string;
}

export interface GaragedoorFinish {
  id: string;
  /** Finish as written. */
  label: string;
}

/** A door finishes row. A chip for each finish with a tick and a solid fill on the one picked, and a line in words (Finishes 4, picked Oak). Finishes are props from the desk, nothing is advised. */
const GaragedoorFinishesRow = React.forwardRef<HTMLDivElement, GaragedoorFinishesRowProps>(({ finishes, picked, className, ...props }, ref) => {
  const hit = finishes.find((f) => f.id === picked);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{finishes.map((f) => (<li key={f.id} className={cn("flex items-center gap-1 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold", f.id === picked ? "bg-foreground text-background" : "text-foreground")}>{f.id === picked ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{f.label}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{finishes.length === 0 ? "Finishes none offered" : `Finishes ${finishes.length}, ${hit ? `picked ${hit.label}` : "none picked"}`}</p>
    </div>
  );
});
GaragedoorFinishesRow.displayName = "GaragedoorFinishesRow";

export { GaragedoorFinishesRow };
