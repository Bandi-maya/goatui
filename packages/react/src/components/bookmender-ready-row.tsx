"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookmenderReadyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Books ready to go back, first in line first. */
  books: BookmenderReady[];
}

export interface BookmenderReady {
  id: string;
  /** Book title as written. */
  label: string;
  /** Shelf mark as written, such as QA76. */
  mark: string;
}

/** A ready books row. A line for each mended book with its shelf mark, the first one solid, and a line in words (Ready 3 listed, first Atlas QA76). Marks are props from the bench, display only, nothing is advised. */
const BookmenderReadyRow = React.forwardRef<HTMLDivElement, BookmenderReadyRowProps>(({ books, className, ...props }, ref) => {
  const first = books[0];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold text-foreground">{books.map((b, i) => (<li key={b.id} className={cn("flex items-center gap-2 rounded-md border-2 border-foreground px-2 py-1", i === 0 ? "bg-foreground text-background" : "bg-card")}><svg aria-hidden viewBox="0 0 16 20" className="h-4 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 2h10v16H3zM6 2v16" /></svg><span className="min-w-0 flex-1 truncate">{b.label}</span><span className="tabular-nums">{b.mark}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{!first ? "Ready none listed" : `Ready ${books.length} listed, first ${first.label} ${first.mark}`}</p>
    </div>
  );
});
BookmenderReadyRow.displayName = "BookmenderReadyRow";

export { BookmenderReadyRow };
