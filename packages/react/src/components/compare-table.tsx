"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface CompareColumn {
  id: string;
  name: string;
  /** Optional price line under the name. */
  price?: string;
}

export interface CompareRow {
  feature: string;
  /** One value per column. true is included, false is not included, a string shows as text. */
  values: Array<boolean | string>;
}

export interface CompareTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  columns: CompareColumn[];
  rows: CompareRow[];
  /** Controlled highlighted column id. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Accessible name of the scroll region. */
  label?: string;
}

/** Feature by plan table. Column headers are toggle buttons that highlight their column. */
const CompareTable = React.forwardRef<HTMLDivElement, CompareTableProps>(({ columns, rows, value, defaultValue, onValueChange, label = "Plan comparison", className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? columns[0]?.id);
  const active = value ?? inner;
  const set = (id: string) => {
    setInner(id);
    onValueChange?.(id);
  };
  return (
    <div ref={ref} role="region" aria-label={label} tabIndex={0} className={cn("overflow-x-auto rounded-xl border border-border bg-card text-card-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...props}>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            <th scope="col" className="p-3 text-left"><span className="sr-only">Feature</span></th>
            {columns.map((c) => (
              <th key={c.id} scope="col" data-selected={c.id === active} className={cn("p-1 text-center", c.id === active && "bg-primary/10")}>
                <button type="button" aria-pressed={c.id === active} onClick={() => set(c.id)} className="w-full rounded-md px-3 py-2 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {c.name}
                  {c.price ? <small className="block font-normal text-muted-foreground tabular-nums">{c.price}</small> : null}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.feature} className="border-t border-border">
              <th scope="row" className="p-3 text-left font-medium">{r.feature}</th>
              {columns.map((c, i) => {
                const v = r.values[i];
                return (
                  <td key={c.id} className={cn("p-3 text-center tabular-nums", c.id === active && "bg-primary/10")}>
                    {typeof v === "string" ? v : v ? <span role="img" aria-label="Included" className="text-primary">✓</span> : <span role="img" aria-label="Not included" className="text-muted-foreground">–</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
CompareTable.displayName = "CompareTable";
export { CompareTable };
