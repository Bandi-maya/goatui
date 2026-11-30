"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookplateTympansRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tympan entries, each with its count. */
  tympans: BookplateTympan[];
}

export interface BookplateTympan {
  id: string;
  /** Tympan type as written, such as Vellum. */
  label: string;
  /** Tympans in stock. */
  stock: number;
}

/** A tympans row. A bar for each tympan type, drawn across and as long as its count with the name beside it, the largest solid, and a line in words (Tympans 3 types, 9 tympans, most Vellum). Counts are props from the bench, display only, nothing is advised. */
const BookplateTympansRow = React.forwardRef<HTMLDivElement, BookplateTympansRowProps>(({tympans, className, ...props }, ref) => {
  const total = tympans.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...tympans.map((x) => x.stock));
  const most = tympans.find((x) => x.stock === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">{tympans.map((x) => (<li key={x.id} className="flex items-center gap-2"><span className="w-20 shrink-0 truncate">{x.label}</span><span className={cn("block h-4 rounded-sm border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} style={{ width: `${Math.max(8, top ? (x.stock / top) * 60 : 8)}%` }} /><span className="ml-auto">{x.stock}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{tympans.length === 0 || !most || total === 0 ? "Tympans none in stock" : `Tympans ${tympans.length} ${tympans.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "tympan" : "tympans"}, most ${most.label}`}</p>
    </div>
  );
});
BookplateTympansRow.displayName = "BookplateTympansRow";

export { BookplateTympansRow };
