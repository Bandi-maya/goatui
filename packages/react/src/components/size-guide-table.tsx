"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SizeRow { size: string; /** Measurements in cm, in the order of columns. */ values: readonly number[] }
export interface SizeGuideTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Measurement names, such as Chest. */
  columns: readonly string[];
  rows: readonly SizeRow[];
  unit?: "cm" | "in";
  defaultUnit?: "cm" | "in";
  onUnitChange?: (unit: "cm" | "in") => void;
  /** Size picked on the product, highlighted in the table. */
  selectedSize?: string;
  onSizeSelect?: (size: string) => void;
}

/** A size chart with a cm and inch switch. The picked size is marked with the words Your size as well as a heavier row, and the row header selects a size. */
const SizeGuideTable = React.forwardRef<HTMLDivElement, SizeGuideTableProps>(({ columns, rows, unit, defaultUnit = "cm", onUnitChange, selectedSize, onSizeSelect, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultUnit), u = unit ?? inner;
  const set = (n: "cm" | "in") => { setInner(n); onUnitChange?.(n); };
  const fmt = (v: number) => (u === "cm" ? String(v) : (v / 2.54).toFixed(1));
  return (
    <div ref={ref} className={cn("w-full max-w-lg rounded-md border border-border bg-card", className)} {...props}>
      <div className="flex items-center justify-between gap-3 border-b border-border p-3">
        <span className="text-sm font-semibold text-foreground">Size guide</span>
        <div role="group" aria-label="Unit" className="flex rounded-md border border-border p-0.5">
          {(["cm", "in"] as const).map((k) => <button key={k} type="button" aria-pressed={u === k} onClick={() => set(k)} className={cn("min-h-9 min-w-12 rounded-[4px] px-3 text-sm", u === k ? "bg-foreground text-background" : "text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{k === "cm" ? "cm" : "inch"}</button>)}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm tabular-nums">
          <caption className="sr-only">Body measurements in {u === "cm" ? "centimetres" : "inches"} by size</caption>
          <thead><tr className="text-left text-muted-foreground"><th scope="col" className="p-3 font-medium">Size</th>{columns.map((c) => <th key={c} scope="col" className="p-3 font-medium">{c}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => {
              const on = r.size === selectedSize;
              return (
                <tr key={r.size} aria-selected={on || undefined} className={cn("border-t border-border", on && "bg-muted font-semibold")}>
                  <th scope="row" className="p-1 text-left">
                    <button type="button" onClick={() => onSizeSelect?.(r.size)} aria-label={`Choose size ${r.size}${on ? ", your size" : ""}`} className={cn("flex min-h-10 items-center gap-2 rounded-md px-2 text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{r.size}{on && <span className="rounded-[4px] border border-foreground px-1 text-[10px] font-medium uppercase">Your size</span>}</button>
                  </th>
                  {r.values.map((v, k) => <td key={k} className="p-3 text-foreground">{fmt(v)}</td>)}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
});
SizeGuideTable.displayName = "SizeGuideTable";

export { SizeGuideTable };
