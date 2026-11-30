"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type Allergen = "gluten" | "dairy" | "egg" | "nuts" | "sesame" | "soy";
export type AllergenLevel = "contains" | "may-contain" | "free";

export interface AllergenLabelChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  allergen: Allergen;
  level: AllergenLevel;
}

const N: Record<Allergen, string> = { gluten: "gluten", dairy: "dairy", egg: "egg", nuts: "nuts", sesame: "sesame", soy: "soy" };
const L: Record<AllergenLevel, string> = { contains: "Contains", "may-contain": "May contain", free: "Free from" };
const P: Record<AllergenLevel, string> = { contains: "M10 3l8 14H2zM10 8v4M10 14.5v.5", "may-contain": "M7.5 7.5a2.5 2.5 0 114 1.9c-1 .7-1.5 1.1-1.5 2.1M10 15v.5", free: "M4 10.5l4 4 8-9" };

/** An allergen label chip. An icon and the full phrase (Contains nuts, May contain sesame, Free from gluten). Contains is solid, may contain is dashed, free is plain, so the level reads without colour. */
const AllergenLabelChip = React.forwardRef<HTMLSpanElement, AllergenLabelChipProps>(({ allergen, level, className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-md border-2 px-2.5 text-sm font-semibold", level === "contains" ? "border-foreground bg-foreground text-background" : level === "may-contain" ? "border-dashed border-foreground text-foreground" : "border-border bg-muted text-foreground", className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={P[level]} /></svg>
    {L[level]} {N[allergen]}
  </span>
));
AllergenLabelChip.displayName = "AllergenLabelChip";

export { AllergenLabelChip };
