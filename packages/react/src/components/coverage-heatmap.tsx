"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CoverageCell { staffed: number; required: number }
export interface CoverageHeatmapProps {
  /** Row labels, for example hours or shifts. */
  rows: readonly string[];
  /** Column labels, for example days. */
  columns: readonly string[];
  /** cells[row][column] */
  cells: readonly (readonly CoverageCell[])[];
  onCellSelect?: (row: number, column: number, cell: CoverageCell) => void;
  className?: string;
}

const kind = (c: CoverageCell) => (c.staffed < c.required ? "short" : c.staffed > c.required ? "over" : "full");
const style = { short: "bg-destructive/25 border-destructive", full: "bg-success/20 border-success", over: "bg-primary/20 border-primary" } as const;
const text = { short: "short", full: "covered", over: "extra" } as const;

/** Staffed against required people per slot. Each cell prints "staffed/required" and a word, so color is never the only signal. */
function CoverageHeatmap({ rows, columns, cells, onCellSelect, className }: CoverageHeatmapProps) {
  const [sel, setSel] = React.useState<string | null>(null);
  return (
    <div className={cn("w-full overflow-x-auto rounded-2xl border border-border bg-card p-2 text-card-foreground", className)}>
      <table className="w-full min-w-[26rem] table-fixed border-separate border-spacing-1 text-xs">
        <caption className="sr-only">Team coverage, staffed over required</caption>
        <colgroup><col className="w-20" /></colgroup><thead><tr><td />{columns.map((c) => <th key={c} scope="col" className="p-1 font-medium text-muted-foreground">{c}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r}>
              <th scope="row" className="pr-2 text-right font-medium text-muted-foreground">{r}</th>
              {columns.map((c, j) => {
                const cell = cells[i]?.[j]; if (!cell) return <td key={c} />;
                const k = kind(cell); const id = `${i}:${j}`;
                return (
                  <td key={c}>
                    <button type="button" aria-label={`${r}, ${c}: ${cell.staffed} of ${cell.required} staffed, ${text[k]}`} aria-pressed={sel === id} onClick={() => { setSel(id); onCellSelect?.(i, j, cell); }}
                      className={cn("min-h-11 w-full rounded-lg border px-1 text-foreground transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", style[k], sel === id && "ring-2 ring-ring")}>
                      <span className="block font-semibold tabular-nums">{cell.staffed}/{cell.required}</span><span className="block opacity-80">{text[k]}</span>
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { CoverageHeatmap };
