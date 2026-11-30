"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface SizeGuideTablePropsHx extends Omit<LoaderBaseProps, "children" | "onChange"> {
  /** Column headings after the size column, for example Chest, Waist. */
  columns: string[];
  rows: { size: string; values: string[] }[];
  unit?: string;
  /** Highlighted size. */
  highlight?: string | null;
  caption?: string;
}

/** Table body for a size guide with an optional highlighted row. */
export const SizeGuideTableHx = React.forwardRef<HTMLDivElement, SizeGuideTablePropsHx>(({ columns, rows, unit, highlight, caption = "Size guide", className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-md overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
    <table aria-label={label} className="w-full border-collapse text-left text-xs">
      <caption className="px-3 pb-1 pt-3 text-left text-sm font-semibold text-foreground">{caption}{unit && <span className="ml-1.5 text-xs font-normal text-muted-foreground">in {unit}</span>}</caption>
      <thead><tr className="border-b border-border text-muted-foreground"><th scope="col" className="px-3 py-2 font-medium">Size</th>{columns.map((c) => <th key={c} scope="col" className="px-3 py-2 text-right font-medium">{c}</th>)}</tr></thead>
      <tbody>
        {rows.map((r) => {
          const on = r.size === highlight;
          return <tr key={r.size} aria-current={on ? "true" : undefined} className={cn("border-b border-border last:border-b-0", on && "bg-primary/10")}><th scope="row" className={cn("px-3 py-2 font-semibold", on ? "text-primary" : "text-foreground")}>{r.size}</th>{r.values.map((v, i) => <td key={i} className="px-3 py-2 text-right tabular-nums text-foreground">{v}</td>)}</tr>;
        })}
      </tbody>
    </table>
  </div>
));
SizeGuideTableHx.displayName = "SizeGuideTableHx";
