"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrateflipGradeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sleeve grade as a position on the scale, from 0. */
  sleeve: number;
  /** Disc grade as a position on the scale, from 0. */
  disc: number;
  /** Grade names from lowest to highest. Defaults to P, G, VG, VG+, NM, M. */
  grades?: string[];
}

const DEFAULT = ["P", "G", "VG", "VG+", "NM", "M"];

/** A sleeve and disc grade row. Two steps strips with the grade marked on each and a line in words (Sleeve VG+, disc NM, disc above sleeve, or grades match). Grades are props from the counter, nothing is priced. */
const CrateflipGradeRow = React.forwardRef<HTMLDivElement, CrateflipGradeRowProps>(({ sleeve, disc, grades = DEFAULT, className, ...props }, ref) => {
  const cl = (n: number) => Math.min(Math.max(n, 0), grades.length - 1);
  const s = cl(sleeve);
  const d = cl(disc);
  const strip = (label: string, at: number) => (
    <div className="flex items-center gap-3"><span className="w-12 text-xs font-semibold text-foreground">{label}</span><span aria-hidden className="flex flex-1 gap-1">{grades.map((g, i) => (<span key={g} className={cn("h-3 flex-1 rounded-md border-2 border-foreground", i <= at ? "bg-foreground" : "bg-card")} />))}</span></div>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-col gap-2">{strip("Sleeve", s)}{strip("Disc", d)}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sleeve ${grades[s]}, disc ${grades[d]}, ${d > s ? "disc above sleeve" : d < s ? "disc below sleeve" : "grades match"}`}</p>
    </div>
  );
});
CrateflipGradeRow.displayName = "CrateflipGradeRow";

export { CrateflipGradeRow };
