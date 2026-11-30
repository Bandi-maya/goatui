"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Checkbox } from "./checkbox";

export interface CompactGridColumn {
  key: string;
  label: string;
  numeric?: boolean;
}

export interface CompactDataGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  columns?: CompactGridColumn[];
  rows?: Record<string, string | number>[];
  /** Row id key, defaults to "id". */
  rowKey?: string;
  value?: (string | number)[];
  defaultValue?: (string | number)[];
  onValueChange?: (ids: (string | number)[]) => void;
}

const DEMO_COLUMNS: CompactGridColumn[] = [
  { key: "id", label: "ID", numeric: true },
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
  { key: "team", label: "Team" },
  { key: "email", label: "Email" },
  { key: "status", label: "Status" },
];
const DEMO_ROWS: Record<string, string | number>[] = [
  { id: 1, name: "Asha Verma", role: "Design Lead", team: "Studio", age: 31, email: "asha@goatui.dev", status: "Active" },
  { id: 2, name: "Rohan Iyer", role: "Engineer", team: "Platform", age: 27, email: "rohan@goatui.dev", status: "Active" },
  { id: 3, name: "Meera Nair", role: "PM", team: "Core", age: 34, email: "meera@goatui.dev", status: "Away" },
  { id: 4, name: "Dev Kulkarni", role: "Engineer", team: "Infra", age: 25, email: "dev@goatui.dev", status: "Active" },
  { id: 5, name: "Sana Sheikh", role: "Data", team: "Core", age: 29, email: "sana@goatui.dev", status: "Offline" },
];

/** Dense enterprise grid with header and per-row selection checkboxes. */
const CompactDataGrid = React.forwardRef<HTMLDivElement, CompactDataGridProps>(
  ({ columns = DEMO_COLUMNS, rows = DEMO_ROWS, rowKey = "id", value, defaultValue = [2], onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<(string | number)[]>(defaultValue);
    const sel = value ?? inner;
    const setSel = (ids: (string | number)[]) => {
      if (value === undefined) setInner(ids);
      onValueChange?.(ids);
    };
    const toggle = (id: string | number) => setSel(sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id]);
    const allIds = rows.map((r) => r[rowKey]);
    const all = allIds.length > 0 && allIds.every((id) => sel.includes(id));
    return (
      <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              <th className="w-9 px-3 py-2">
                <Checkbox aria-label="Select all rows" checked={all} onCheckedChange={() => setSel(all ? [] : allIds)} />
              </th>
              {columns.map((c) => (
                <th key={c.key} className={cn("px-3 py-2", c.numeric && "text-right")}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => {
              const id = row[rowKey];
              const on = sel.includes(id);
              return (
                <tr key={id} data-selected={on || undefined} className={cn("transition-colors hover:bg-muted/40 data-[selected]:bg-muted/60")}>
                  <td className="px-3 py-2">
                    <Checkbox aria-label={`Select ${row.name ?? id}`} checked={on} onCheckedChange={() => toggle(id)} />
                  </td>
                  {columns.map((c, ci) => (
                    <td key={c.key} className={cn("px-3 py-2 text-foreground", c.numeric && "text-right tabular-nums")}>
                      {c.key === "id" ? (
                        <span className="tabular-nums text-muted-foreground">#{String(id).padStart(3, "0")}</span>
                      ) : ci === 1 ? (
                        <strong className="font-semibold">{row[c.key]}</strong>
                      ) : (
                        String(row[c.key] ?? "")
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }
);
CompactDataGrid.displayName = "CompactDataGrid";

export { CompactDataGrid };
