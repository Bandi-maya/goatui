"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShelfBook { id: string; title: string; pages: number; pagesRead: number }
export interface ReadingShelfProps extends React.HTMLAttributes<HTMLDivElement> {
  books: readonly ShelfBook[];
  onBookSelect?: (id: string) => void;
}

/** Books as spines on a shelf. Spine height follows page count and a bottom bar fills with pages read. Finished books are marked Done. */
const ReadingShelf = React.forwardRef<HTMLDivElement, ReadingShelfProps>(({ books, onBookSelect, className, ...props }, ref) => {
  const max = Math.max(1, ...books.map((b) => b.pages)), done = books.filter((b) => b.pagesRead >= b.pages).length;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{done} of {books.length} books finished</p>
      <ul className="mt-3 flex h-36 items-end gap-1.5 border-b-4 border-foreground/70 px-1">{books.map((b) => { const d = b.pagesRead >= b.pages, h = 55 + (b.pages / max) * 45; return (
        <li key={b.id} className="flex h-full items-end"><button type="button" onClick={() => onBookSelect?.(b.id)} aria-label={`${b.title}, ${b.pagesRead} of ${b.pages} pages${d ? ", done" : ""}`} className={cn("relative flex w-9 flex-col items-center justify-between overflow-hidden rounded-t-md border-2 border-foreground py-1 transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transform-none", d ? "bg-foreground text-background" : "bg-card text-foreground")} style={{ height: `${h}%` }}>
          <span aria-hidden className="flex-1 overflow-hidden text-[11px] font-medium [text-orientation:mixed] [writing-mode:vertical-rl]">{b.title}</span>
          <span aria-hidden className="mt-1 w-full">{d ? <span className="block text-center text-[9px] uppercase">Done</span> : <span className="block h-1.5 w-full bg-muted"><span className="block h-full bg-foreground" style={{ width: `${(b.pagesRead / b.pages) * 100}%` }} /></span>}</span>
        </button></li>); })}</ul>
    </div>
  );
});
ReadingShelf.displayName = "ReadingShelf";

export { ReadingShelf };
