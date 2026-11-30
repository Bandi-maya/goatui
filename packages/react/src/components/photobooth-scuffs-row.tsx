"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PhotoboothScuffsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Units returned with the marks noted on each. */
  units: PhotoboothUnit[];
}

export interface PhotoboothUnit {
  id: string;
  /** Unit as written. */
  label: string;
  /** Marks noted on return. */
  marks: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A return marks row. A ruled line for each unit with its name and the marks noted or the word clean, and a line in words (Scuffs 3 marks on 2 of 3 units). Counts are props from the desk, nothing is advised. */
const PhotoboothScuffsRow = React.forwardRef<HTMLDivElement, PhotoboothScuffsRowProps>(({ units, className, ...props }, ref) => {
  const total = units.reduce((a, u) => a + u.marks, 0);
  const n = units.filter((u) => u.marks > 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="border-t-2 border-foreground">{units.map((u) => (<li key={u.id} className="flex items-center justify-between gap-3 border-b-2 border-foreground py-1 text-xs font-bold tabular-nums text-foreground"><span>{u.label}</span><span className={cn("rounded-md border-2 border-foreground px-1.5", u.marks > 0 ? "bg-foreground text-background" : "bg-card")}>{u.marks > 0 ? plural(u.marks, "mark") : "clean"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{units.length === 0 ? "Scuffs none returned" : `Scuffs ${plural(total, "mark")} on ${n} of ${plural(units.length, "unit")}`}</p>
    </div>
  );
});
PhotoboothScuffsRow.displayName = "PhotoboothScuffsRow";

export { PhotoboothScuffsRow };
