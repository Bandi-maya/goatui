"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookmenderBoardsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Boards with the count in stock. */
  thicknesses: BookmenderBoard[];
}

export interface BookmenderBoard {
  id: string;
  /** Board thickness in millimetres. */
  mm: number;
  /** Sheets in stock. */
  sheets: number;
}

/** A boards row. A slab for each board thickness drawn to scale with the millimetres and count beside it, and a line in words (Boards 3 thicknesses, 24 sheets, thickest 3 mm). Counts are props from the bench, display only, nothing is advised. */
const BookmenderBoardsRow = React.forwardRef<HTMLDivElement, BookmenderBoardsRowProps>(({ thicknesses, className, ...props }, ref) => {
  const total = thicknesses.reduce((a, x) => a + x.sheets, 0);
  const top = Math.max(0, ...thicknesses.map((x) => x.mm));
  const most = thicknesses.find((x) => x.mm === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-2 text-xs font-bold tabular-nums text-foreground">{thicknesses.map((x) => (<li key={x.id} className="flex items-center gap-2"><span className="block w-16 shrink-0 rounded-sm border-2 border-foreground bg-foreground" style={{ height: `${Math.max(4, x.mm * 4)}px` }} /><span>{x.mm} mm</span><span className="ml-auto">x{x.sheets}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{thicknesses.length === 0 || !most || total === 0 ? "Boards none in stock" : `Boards ${thicknesses.length} ${thicknesses.length === 1 ? "thickness" : "thicknesses"}, ${total} ${total === 1 ? "sheet" : "sheets"}, thickest ${most.mm} mm`}</p>
    </div>
  );
});
BookmenderBoardsRow.displayName = "BookmenderBoardsRow";

export { BookmenderBoardsRow };
