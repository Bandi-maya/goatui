"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface VintageScore { year: string; score: number }
export interface VintageCompareRowProps extends Base {
  name: string;
  a: VintageScore;
  b: VintageScore;
}

/** Two vintages of one wine side by side with scores out of 100. The higher one is named in words. */
export const VintageCompareRow = React.forwardRef<HTMLDivElement, VintageCompareRowProps>(({ name, a, b, className, label, ...props }, ref) => {
  const lead = a.score === b.score ? "Tie" : `${a.score > b.score ? a.year : b.year} leads`;
  const cell = (v: VintageScore) => <div className="min-w-0 flex-1 rounded-lg bg-muted px-3 py-2 text-center"><p className="m-0 text-xs text-muted-foreground">{v.year}</p><p className="m-0 text-xl font-bold tabular-nums text-foreground">{v.score}</p></div>;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><span className="w-0 min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{label ?? name}</span><span className="shrink-0 text-xs font-semibold text-foreground">{lead}</span></div>
      <div className="mt-2 flex gap-2">{cell(a)}{cell(b)}</div>
    </div>
  );
});
VintageCompareRow.displayName = "VintageCompareRow";
