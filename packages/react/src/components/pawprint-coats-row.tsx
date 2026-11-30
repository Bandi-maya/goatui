"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawprintCoatsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Coat types with the pets booked. */
  coats: PawprintCoat[];
}

export interface PawprintCoat {
  id: string;
  /** Coat type as written, such as Curly. */
  label: string;
  /** Pets booked with this coat. */
  pets: number;
}

/** A coat types row. A tile for each coat type with a wavy line under its count, the largest group solid, and a line in words (Coats 3, 12 pets, most Curly). Counts are props from the desk, display only, nothing is advised. */
const PawprintCoatsRow = React.forwardRef<HTMLDivElement, PawprintCoatsRowProps>(({ coats, className, ...props }, ref) => {
  const total = coats.reduce((a, c) => a + c.pets, 0);
  const top = Math.max(0, ...coats.map((c) => c.pets));
  const most = coats.find((c) => c.pets === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-1.5 text-xs font-bold tabular-nums">{coats.map((c) => (<li key={c.id} className={cn("flex min-w-0 flex-1 flex-col items-center gap-1 rounded-md border-2 border-foreground px-1 py-2", c === most ? "bg-foreground text-background" : "bg-card text-foreground")}><span className="text-base">{c.pets}</span><svg aria-hidden viewBox="0 0 40 8" className="h-2 w-10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M2 4Q7 -1 12 4T22 4T32 4T38 4" /></svg><span className="max-w-full truncate">{c.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{coats.length === 0 || !most || total === 0 ? "Coats none booked" : `Coats ${coats.length}, ${total} ${total === 1 ? "pet" : "pets"}, most ${most.label}`}</p>
    </div>
  );
});
PawprintCoatsRow.displayName = "PawprintCoatsRow";

export { PawprintCoatsRow };
