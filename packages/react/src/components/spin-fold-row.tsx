"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpinTable {
  id: string;
  /** Table as written, for example Table 2. */
  name: string;
  /** True when someone is using the table. */
  taken: boolean;
}

export interface SpinFoldRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Folding tables in the shop. */
  tables: SpinTable[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A folding tables row. Each table as a square, solid when taken and open when free, with its name and the state in words (Free, In use), and a line counting the free ones (2 of 4 tables free). States are props from the shop. */
const SpinFoldRow = React.forwardRef<HTMLDivElement, SpinFoldRowProps>(({ tables, className, ...props }, ref) => {
  const free = tables.filter((t) => !t.taken).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="grid grid-cols-2 gap-2">
        {tables.map((t) => (
          <li key={t.id} className={cn("flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", t.taken ? "border-border" : "border-border")}><span aria-hidden className={cn("block h-4 w-4 shrink-0 rounded-md border-2 border-foreground", t.taken ? "bg-foreground" : "bg-card")} /><span><span className="block text-sm font-semibold">{t.name}</span><span className="font-semibold">{t.taken ? "In use" : "Free"}</span></span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{free} of {plural(tables.length, "table")} free</p>
    </div>
  );
});
SpinFoldRow.displayName = "SpinFoldRow";

export { SpinFoldRow };
