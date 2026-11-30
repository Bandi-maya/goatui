"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrienteerCluesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Control descriptions in order. */
  clues: OrienteerClue[];
}

export interface OrienteerClue {
  id: string;
  /** Control code as written. */
  code: string;
  /** Feature word as written. */
  feature: string;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A control descriptions row. A table style cell for each control with the code in a heavy box and the feature word, and a line in words (Clues 3 controls, first 31 Boulder). Words are props from the tent, nothing is advised. */
const OrienteerCluesRow = React.forwardRef<HTMLDivElement, OrienteerCluesRowProps>(({ clues, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <ul aria-hidden className="grid grid-cols-2 gap-1 sm:grid-cols-3">{clues.map((c) => (<li key={c.id} className="flex items-center gap-1.5 rounded-md border-2 border-foreground px-1 py-1 text-xs font-semibold text-foreground"><span className="rounded-md bg-foreground px-1.5 text-xs font-bold tabular-nums text-card">{c.code}</span><span>{c.feature}</span></li>))}</ul>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{clues.length === 0 ? "Clues none" : `Clues ${plural(clues.length, "control")}, first ${clues[0].code} ${clues[0].feature}`}</p>
  </div>
));
OrienteerCluesRow.displayName = "OrienteerCluesRow";

export { OrienteerCluesRow };
