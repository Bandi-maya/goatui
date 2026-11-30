"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PencilIcon, CheckIcon, XIcon } from "../lib/table-shared";
import { FOCUS_RING } from "./check-box";

export interface CellEditRow {
  id?: string | number;
  cells: string[];
}

export interface CellEditTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  columns?: string[];
  value?: CellEditRow[];
  defaultValue?: CellEditRow[];
  onValueChange?: (rows: CellEditRow[]) => void;
  caption?: string;
}

const DEMO_COLUMNS = ["Task", "Owner", "Status"];
const DEMO_ROWS: CellEditRow[] = [
  { id: 1, cells: ["Cut launch teaser", "Lena", "In progress"] },
  { id: 2, cells: ["Ship tokens v2", "Aya", "Review"] },
  { id: 3, cells: ["Fix export bug", "Chris", "Todo"] },
  { id: 4, cells: ["Write changelog", "Ana", "Done"] },
];

/** Click a cell to edit it in place; Enter saves, Escape cancels. Migration of gallery TableV29. */
const CellEditTable = React.forwardRef<HTMLDivElement, CellEditTableProps>(
  ({ columns = DEMO_COLUMNS, value, defaultValue = DEMO_ROWS, onValueChange, caption = "Click any cell to edit - Enter saves, Esc cancels", className, ...props }, ref) => {
    const [inner, setInner] = React.useState<CellEditRow[]>(defaultValue);
    const rows = value ?? inner;
    const [edit, setEdit] = React.useState<{ r: number; c: number } | null>(null);
    const [draft, setDraft] = React.useState("");
    const [saved, setSaved] = React.useState<string | null>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);

    React.useEffect(() => {
      if (edit) inputRef.current?.focus();
    }, [edit]);

    const commit = () => {
      if (!edit) return;
      const next = rows.map((r, i) => (i === edit.r ? { ...r, cells: r.cells.map((c, j) => (j === edit.c ? draft : c)) } : r));
      if (value === undefined) setInner(next);
      onValueChange?.(next);
      setSaved(`${edit.r}-${edit.c}`);
      setEdit(null);
      window.setTimeout(() => setSaved(null), 900);
    };

    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                {columns.map((c) => (
                  <th key={c} className="px-3 py-2.5">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((row, r) => (
                <tr key={row.id ?? r} className="transition-colors hover:bg-muted/40">
                  {row.cells.map((cell, c) => {
                    const isEdit = edit?.r === r && edit?.c === c;
                    const flash = saved === `${r}-${c}`;
                    return (
                      <td key={c} className={cn("px-3 py-2.5 transition-colors", flash && "bg-success/10")}>
                        {isEdit ? (
                          <span className="flex items-center gap-1">
                            <input
                              ref={inputRef}
                              value={draft}
                              onChange={(e) => setDraft(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") commit();
                                if (e.key === "Escape") setEdit(null);
                              }}
                              aria-label={`Edit ${columns[c]}`}
                              className="h-8 w-full min-w-24 rounded-md border border-input bg-background px-2 text-[13px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            />
                            <button type="button" aria-label="Save" onClick={commit} className={cn("grid size-7 shrink-0 place-items-center rounded-md text-success hover:bg-success/10", FOCUS_RING)}>
                              <CheckIcon size={13} />
                            </button>
                            <button type="button" aria-label="Cancel" onClick={() => setEdit(null)} className={cn("grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted", FOCUS_RING)}>
                              <XIcon size={12} />
                            </button>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setEdit({ r, c });
                              setDraft(cell);
                            }}
                            className={cn("group inline-flex items-center gap-1 rounded-md px-1 py-0.5 text-left text-foreground hover:bg-muted", FOCUS_RING)}
                          >
                            {cell}
                            <PencilIcon size={10} className="text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                          </button>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {caption && <p className="mt-1.5 text-center text-[11px] text-muted-foreground">{caption}</p>}
      </div>
    );
  }
);
CellEditTable.displayName = "CellEditTable";

export { CellEditTable };
