"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawprintSizesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Size classes with the pets booked. */
  sizes: PawprintSize[];
}

export interface PawprintSize {
  id: string;
  /** Size class as written, such as Small. */
  label: string;
  /** Pets booked in this class. */
  pets: number;
}

/** A pets by size row. A line for each size class with a dot for each pet booked and the count, the largest group solid, and a line in words (Sizes 3, 14 pets, most Small). Counts are props from the desk, display only, nothing is advised. */
const PawprintSizesRow = React.forwardRef<HTMLDivElement, PawprintSizesRowProps>(({ sizes, className, ...props }, ref) => {
  const total = sizes.reduce((a, s) => a + s.pets, 0);
  const top = Math.max(0, ...sizes.map((s) => s.pets));
  const most = sizes.find((s) => s.pets === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-2 text-xs font-bold tabular-nums text-foreground">{sizes.map((s) => (<li key={s.id} className="flex items-center gap-2"><span className="w-16 shrink-0">{s.label}</span><span className="flex flex-1 flex-wrap gap-1">{Array.from({ length: Math.min(s.pets, 14) }, (_, i) => (<span key={i} className={cn("block h-3 w-3 rounded-full border-2 border-foreground", s === most ? "bg-foreground" : "bg-card")} />))}</span><span>{s.pets}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sizes.length === 0 || !most || total === 0 ? "Sizes none booked" : `Sizes ${sizes.length}, ${total} ${total === 1 ? "pet" : "pets"}, most ${most.label}`}</p>
    </div>
  );
});
PawprintSizesRow.displayName = "PawprintSizesRow";

export { PawprintSizesRow };
