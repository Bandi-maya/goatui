"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookplateBurinsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Burin entries, each with its count. */
  burins: BookplateBurin[];
}

export interface BookplateBurin {
  id: string;
  /** Burin type as written, such as Lozenge. */
  label: string;
  /** Burins in stock. */
  stock: number;
}

/** A burins row. A burin for each type with its count, the most drawn heaviest, and a line in words (Burins 3 types, 6 burins, most Lozenge). Counts are props from the bench, display only, nothing is advised. */
const BookplateBurinsRow = React.forwardRef<HTMLDivElement, BookplateBurinsRowProps>(({burins, className, ...props }, ref) => {
  const total = burins.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...burins.map((x) => x.stock));
  const most = burins.find((x) => x.stock === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{burins.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={x === most ? 3 : 2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 16 L13 7" /><path d="M13 7 L16 4" /><circle cx="17" cy="3" r="1.6" /></svg><span>{x.stock}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{burins.length === 0 || !most || total === 0 ? "Burins none in stock" : `Burins ${burins.length} ${burins.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "burin" : "burins"}, most ${most.label}`}</p>
    </div>
  );
});
BookplateBurinsRow.displayName = "BookplateBurinsRow";

export { BookplateBurinsRow };
