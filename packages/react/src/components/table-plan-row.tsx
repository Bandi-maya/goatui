"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TableGuest {
  guest: string;
  table: string;
}

/** Look up your table and who you're sitting with. */
export interface TablePlanRowProps extends React.HTMLAttributes<HTMLDivElement> {
  couple?: string;
  guests?: TableGuest[];
  note?: string;
}

export const TablePlanRow = React.forwardRef<HTMLDivElement, TablePlanRowProps>(
  function TablePlanRow(
    {
      className,
      couple = "Priya and Tom",
      guests = [
        { guest: "Meera", table: "Table 4, the Foxgloves, with the college lot" },
        { guest: "Dan", table: "Table 2, the Hawthorns, by the window" },
        { guest: "Sunita", table: "Table 1, just along from the top table" },
      ],
      note = "tables are named after the hedgerows round the barn",
      ...props
    },
    ref
  ) {
    const [query, setQuery] = React.useState("");
    const [result, setResult] = React.useState<string | null>(null);

    const find = () => {
      const q = query.trim().toLowerCase();
      if (!q) return;
      const match = guests.find((g) => g.guest.toLowerCase().includes(q));
      setResult(
        match
          ? match.guest + ", you're on " + match.table + "."
          : "Can't spot that spelling. Try the name on your invitation."
      );
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Table plan</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {couple}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Find your seat: {note}.</p>
        <div className="mt-3 flex items-center gap-2">
          <input
            aria-label="Your name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Your first name"
            className="min-w-0 flex-1 rounded-md border border-border bg-muted px-2.5 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <button
            type="button"
            onClick={find}
            className="shrink-0 rounded-md bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/15 active:scale-[0.97] motion-reduce:transition-none"
          >
            Find my table
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {result === null
            ? "Escort cards are on the door as well, if you'd rather look on the day."
            : result}
        </p>
      </div>
    );
  }
);

export default TablePlanRow;
