"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type CompatibilityVerdict = "compatible" | "caution" | "avoid";
export interface SpeciesCompatibilityRowProps extends Base {
  /** First species. */
  a: string;
  /** Second species. */
  b: string;
  verdict: CompatibilityVerdict;
  note?: string;
}

const V: Record<CompatibilityVerdict, { word: string; cls: string }> = { compatible: { word: "Compatible", cls: "bg-success/15" }, caution: { word: "Use caution", cls: "bg-warning/20" }, avoid: { word: "Avoid", cls: "bg-destructive/15" } };

/** Species pairing row with a written verdict. */
export const SpeciesCompatibilityRow = React.forwardRef<HTMLDivElement, SpeciesCompatibilityRowProps>(({ a, b, verdict, note, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? `${a} with ${b}`}</p>
      {note && <p className="m-0 break-words text-xs text-muted-foreground">{note}</p>}
    </div>
    <span className={cn("inline-flex min-h-6 shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-semibold text-foreground", V[verdict].cls)}>{V[verdict].word}</span>
  </div>
));
SpeciesCompatibilityRow.displayName = "SpeciesCompatibilityRow";
