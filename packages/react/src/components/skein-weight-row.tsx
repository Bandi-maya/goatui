"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SkeinWeight = "Lace" | "Fingering" | "Sport" | "DK" | "Worsted" | "Aran" | "Bulky";

export interface SkeinWeightRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Weight of the yarn on the shelf. */
  weight: SkeinWeight;
  /** Weight the pattern lists. */
  listed: SkeinWeight;
}

const ORDER: SkeinWeight[] = ["Lace", "Fingering", "Sport", "DK", "Worsted", "Aran", "Bulky"];
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A yarn weight row. Seven cells from Lace to Bulky, solid up to the yarn's weight with a ring on the weight the pattern lists, and the gap in words (Worsted, pattern lists DK, 1 step heavier, or matches, or lighter). The frame turns to the warning token when they differ. Weights are props from the label and the pattern, nothing is advised. */
const SkeinWeightRow = React.forwardRef<HTMLDivElement, SkeinWeightRowProps>(({ weight, listed, className, ...props }, ref) => {
  const a = ORDER.indexOf(weight);
  const b = ORDER.indexOf(listed);
  const d = a - b;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d === 0 ? "plain" : "warning"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{ORDER.map((w, i) => <span key={w} className={cn("flex h-7 flex-1 items-center justify-center rounded-md border-2 text-[10px] font-semibold", i <= a ? "border-foreground bg-foreground text-background" : "border-dashed border-border text-muted-foreground", i === b && "ring-2 ring-foreground ring-offset-2 ring-offset-card")}>{i + 1}</span>)}</div>
      <div aria-hidden className="mt-0.5 flex justify-between text-[10px] text-muted-foreground"><span>Lace</span><span>Bulky</span></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d === 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{`${weight}, pattern lists ${listed}, ${d === 0 ? "matches" : `${plural(Math.abs(d), "step")} ${d > 0 ? "heavier" : "lighter"}`}`}</p>
    </div>
  );
});
SkeinWeightRow.displayName = "SkeinWeightRow";

export { SkeinWeightRow };
