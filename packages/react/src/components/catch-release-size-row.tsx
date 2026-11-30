"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CatchReleaseSizeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Species name. */
  species: string;
  /** Length in cm. */
  lengthCm: number;
  /** Smallest keep size in cm. Supplied by the parent from local rules. */
  minCm: number;
  /** Largest keep size in cm, when a slot limit applies. */
  maxCm?: number;
}

/** A catch and release size row. Species and length against the keep range, and the result in words (Within keep size, Under keep size, release, Over slot, release) with a frame from the success and warning tokens. The limits come from the parent and local rules. */
const CatchReleaseSizeRow = React.forwardRef<HTMLDivElement, CatchReleaseSizeRowProps>(({ species, lengthCm, minCm, maxCm, className, ...props }, ref) => {
  const under = lengthCm < minCm, over = maxCm !== undefined && lengthCm > maxCm;
  const word = under ? "Under keep size, release" : over ? "Over slot, release" : "Within keep size";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", under || over ? "border-warning" : "border-success", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{species}</p><p className="text-sm font-semibold text-foreground">{lengthCm} cm</p></div>
      <p className="text-xs text-muted-foreground">{maxCm !== undefined ? `Keep range ${minCm} to ${maxCm} cm` : `Keep size ${minCm} cm and over`}, from your local rules</p>
      <p role="status" className="mt-0.5 text-xs font-semibold text-foreground">{word}</p>
    </div>
  );
});
CatchReleaseSizeRow.displayName = "CatchReleaseSizeRow";

export { CatchReleaseSizeRow };
