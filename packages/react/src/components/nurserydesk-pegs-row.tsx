"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NurserydeskPegsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Coat pegs with the child they belong to. */
  pegs: NurserydeskPeg[];
}

export interface NurserydeskPeg {
  id: string;
  /** Child name as written. */
  label: string;
  /** Whether a coat is hung on the peg. */
  hung: boolean;
}

/** A coat pegs row. One name tile for each peg with a hook mark, solid when a coat is hung and dashed when the peg is empty, and a line in words (Pegs 5 of 8 coats hung, 3 empty, or All 8 pegs hung). States are props from the desk, nothing is advised. */
const NurserydeskPegsRow = React.forwardRef<HTMLDivElement, NurserydeskPegsRowProps>(({ pegs, className, ...props }, ref) => {
  const n = pegs.filter((p) => p.hung).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-4 gap-1.5">{pegs.map((p) => (<li key={p.id} className={cn("flex flex-col items-center gap-0.5 rounded-md border-2 border-foreground px-1 py-1 text-xs font-bold", p.hung ? "bg-foreground text-card" : "border-dashed text-foreground")}><span className={cn("h-1.5 w-1.5 rounded-full", p.hung ? "bg-card" : "border border-foreground")} /><span>{p.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === pegs.length ? `All ${pegs.length} pegs hung` : `Pegs ${n} of ${pegs.length} coats hung, ${pegs.length - n} empty`}</p>
    </div>
  );
});
NurserydeskPegsRow.displayName = "NurserydeskPegsRow";

export { NurserydeskPegsRow };
