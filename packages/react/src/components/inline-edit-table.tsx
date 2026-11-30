"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface InlineEditRow {
  id?: string | number;
  cells: string[];
}

export interface InlineEditTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  columns?: string[];
  value?: InlineEditRow[];
  defaultValue?: InlineEditRow[];
  onValueChange?: (rows: InlineEditRow[]) => void;
  /** Hint rendered under the first column. */
  hint?: string;
}

const DEMO_COLUMNS = ["Task", "Owner", "Estimate", "Status"];
const DEMO_ROWS: InlineEditRow[] = [
  { id: 1, cells: ["Radius audit", "Asha", "2d", "In progress"] },
  { id: 2, cells: ["Spring tokens", "Rohan", "1d", "Todo"] },
  { id: 3, cells: ["Table polish", "Meera", "3d", "In progress"] },
  { id: 4, cells: ["Docs pass", "Dev", "1d", "Done"] },
];

/** Table whose cells are contenteditable; edits report through onValueChange. */
const InlineEditTable = React.forwardRef<HTMLDivElement, InlineEditTableProps>(
  ({ columns = DEMO_COLUMNS, value, defaultValue = DEMO_ROWS, onValueChange, hint = "click to edit", className, ...props }, ref) => {
    const [inner, setInner] = React.useState<InlineEditRow[]>(defaultValue);
    const rows = value ?? inner;
    const commit = (rowIndex: number, cellIndex: number, text: string) => {
      const next = rows.map((r, i) => (i === rowIndex ? { ...r, cells: r.cells.map((c, j) => (j === cellIndex ? text : c)) } : r));
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    return (
      <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              {columns.map((c) => (
                <th key={c} className="px-3 py-2.5">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row, ri) => (
              <tr key={row.id ?? ri} className="transition-colors hover:bg-muted/40">
                {row.cells.map((cell, ci) => (
                  <td key={ci} className="px-3 py-2.5">
                    <span
                      role="textbox"
                      aria-label={`Edit ${columns[ci] ?? `column ${ci + 1}`} for ${row.cells[0] ?? `row ${ri + 1}`}`}
                      tabIndex={0}
                      contentEditable
                      suppressContentEditableWarning
                      spellCheck={false}
                      onBlur={(e) => commit(ri, ci, e.currentTarget.textContent ?? "")}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          e.currentTarget.blur();
                        }
                      }}
                      className={cn(
                        "inline-block min-w-8 rounded-md px-1 py-0.5 text-foreground outline-none transition-shadow",
                        "focus-visible:ring-2 focus-visible:ring-ring",
                        ci === 2 && "tabular-nums"
                      )}
                    >
                      {cell}
                    </span>
                    {ci === 0 && hint && <span className="ml-1 text-[10px] text-muted-foreground/60">{hint}</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
);
InlineEditTable.displayName = "InlineEditTable";

export { InlineEditTable };
