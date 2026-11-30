"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HymnSetlistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  order?: number;
  hymn?: string;
  hymnNumber?: number;
  musicalKey?: string;
  verses?: string;
}

/** Hymn setlist row: a hymn in the service order with its number, key and verses to sing. */
export const HymnSetlistRow = React.forwardRef<HTMLDivElement, HymnSetlistRowProps>(function HymnSetlistRow(
  { className, order = 1, hymn = "Great Is Thy Faithfulness", hymnNumber = 140, musicalKey = "E flat", verses = "Verses 1, 2 and 4", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="w-6 shrink-0 text-sm font-bold tabular-nums text-primary">{order}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{hymn}</p>
        <p className="break-words text-xs text-muted-foreground"><span className="tabular-nums">No. {hymnNumber}</span> · {musicalKey} · {verses}</p>
      </div>
    </div>
  );
});
