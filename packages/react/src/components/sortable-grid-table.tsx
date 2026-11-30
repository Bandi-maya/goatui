"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronUpIcon } from "../lib/table-shared";
import { FOCUS_RING } from "./check-box";

export interface SortableGridColumn {
  key: string;
  label: string;
  numeric?: boolean;
}

export interface SortableGridTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  columns?: SortableGridColumn[];
  rows?: Record<string, string | number>[];
  /** Format a numeric cell for display. */
  formatCell?: (key: string, value: string | number) => React.ReactNode;
}

const DEMO_COLUMNS: SortableGridColumn[] = [
  { key: "name", label: "Name" },
  { key: "team", label: "Team" },
  { key: "age", label: "Age", numeric: true },
  { key: "salary", label: "Salary", numeric: true },
];
const DEMO_ROWS: Record<string, string | number>[] = [
  { name: "Asha Verma", team: "Studio", age: 31, salary: 128000 },
  { name: "Rohan Iyer", team: "Platform", age: 27, salary: 142500 },
  { name: "Meera Nair", team: "Core", age: 34, salary: 151000 },
  { name: "Dev Kulkarni", team: "Infra", age: 25, salary: 118000 },
  { name: "Sana Sheikh", team: "Core", age: 29, salary: 136000 },
];

const defaultFormat = (key: string, value: string | number) =>
  key === "salary" && typeof value === "number"
    ? value.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })
    : String(value);

/** Table with click-to-sort headers and aria-sort state. */
const SortableGridTable = React.forwardRef<HTMLDivElement, SortableGridTableProps>(
  ({ columns = DEMO_COLUMNS, rows = DEMO_ROWS, formatCell = defaultFormat, className, ...props }, ref) => {
    const [key, setKey] = React.useState<string>(columns[0]?.key ?? "");
    const [dir, setDir] = React.useState<1 | -1>(1);
    const sorted = React.useMemo(() => {
      const r = [...rows];
      r.sort((a, b) => {
        const x = a[key], y = b[key];
        return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y))) * dir;
      });
      return r;
    }, [rows, key, dir]);
    const click = (k: string) => {
      if (k === key) setDir((d) => (d === 1 ? -1 : 1));
      else {
        setKey(k);
        setDir(1);
      }
    };
    return (
      <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border">
              {columns.map((c) => (
                <th
                  key={c.key}
                  aria-sort={key === c.key ? (dir === 1 ? "ascending" : "descending") : undefined}
                  className="px-3 py-2.5"
                >
                  <button
                    type="button"
                    onClick={() => click(c.key)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md text-[11px] font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground",
                      FOCUS_RING
                    )}
                  >
                    {c.label}
                    <ChevronUpIcon
                      size={12}
                      className={cn("transition-transform duration-150", key === c.key ? "text-primary opacity-100" : "opacity-30", key === c.key && dir === -1 && "rotate-180")}
                    />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sorted.map((row, i) => (
              <tr key={i} className="transition-colors hover:bg-muted/40">
                {columns.map((c, ci) => (
                  <td key={c.key} className={cn("px-3 py-2.5", c.numeric && "text-right tabular-nums")}>
                    {ci === 0 ? <strong className="font-semibold text-foreground">{formatCell(c.key, row[c.key])}</strong> : <span className="text-foreground">{formatCell(c.key, row[c.key])}</span>}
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
SortableGridTable.displayName = "SortableGridTable";

export { SortableGridTable };
