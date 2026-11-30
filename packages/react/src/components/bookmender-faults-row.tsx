"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookmenderFaultsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Faults with the count in stock. */
  kinds: BookmenderFault[];
}

export interface BookmenderFault {
  id: string;
  /** Fault as written, such as Loose hinge. */
  label: string;
  /** Books on the bench with this fault. */
  books: number;
}

/** A faults row. A tile for each fault kind with a small spine mark over its count, the largest solid, and a line in words (Faults 3 kinds, 14 books, most Loose hinge). Counts are props from the bench, display only, nothing is advised. */
const BookmenderFaultsRow = React.forwardRef<HTMLDivElement, BookmenderFaultsRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, x) => a + x.books, 0);
  const top = Math.max(0, ...kinds.map((x) => x.books));
  const most = kinds.find((x) => x.books === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-1.5 text-xs font-bold tabular-nums">{kinds.map((x) => (<li key={x.id} className={cn("flex min-w-0 flex-1 flex-col items-center gap-1 rounded-md border-2 border-foreground px-1 py-2", x === most ? "bg-foreground text-background" : "bg-card text-foreground")}><svg aria-hidden viewBox="0 0 16 20" className="h-5 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 2h10v16H3zM6 2v16" /></svg><span className="text-base">{x.books}</span><span className="max-w-full truncate">{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 || !most || total === 0 ? "Faults none on the bench" : `Faults ${kinds.length} ${kinds.length === 1 ? "kind" : "kinds"}, ${total} ${total === 1 ? "book" : "books"}, most ${most.label}`}</p>
    </div>
  );
});
BookmenderFaultsRow.displayName = "BookmenderFaultsRow";

export { BookmenderFaultsRow };
