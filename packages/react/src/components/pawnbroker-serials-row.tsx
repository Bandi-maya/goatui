"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawnbrokerSerialsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items with the serial number logged, or null when none is logged. */
  serials: PawnbrokerSerial[];
}

export interface PawnbrokerSerial {
  id: string;
  /** Item as written. */
  label: string;
  /** Serial as written, or null when none is logged. */
  code: string | null;
}

/** A serial numbers row. A ruled line for each item with the name at the left and the serial at the right, the word none when nothing is logged, and a line in words (Serials 3 of 4 logged). Serials are props from the desk, nothing is advised. */
const PawnbrokerSerialsRow = React.forwardRef<HTMLDivElement, PawnbrokerSerialsRowProps>(({ serials, className, ...props }, ref) => {
  const n = serials.filter((s) => s.code !== null && s.code !== "").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="border-t-2 border-foreground">{serials.map((s) => (<li key={s.id} className="flex justify-between gap-3 border-b-2 border-foreground py-1 text-xs font-bold text-foreground"><span>{s.label}</span><span className={cn("tabular-nums", s.code ? "font-mono" : "font-semibold")}>{s.code || "none"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{serials.length === 0 ? "Serials none to log" : `Serials ${n} of ${serials.length} logged`}</p>
    </div>
  );
});
PawnbrokerSerialsRow.displayName = "PawnbrokerSerialsRow";

export { PawnbrokerSerialsRow };
