"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SoldOutMarkerRowProps extends Base {
  item: string;
  /** Time it sold out, for example "10:40 am". */
  soldOutAt?: string;
  /** Restock text, for example "More next Saturday". */
  restock?: string;
}

/** Sold out marker row. Says Sold out with an optional time and restock note. */
export const SoldOutMarkerRow = React.forwardRef<HTMLDivElement, SoldOutMarkerRowProps>(({ item, soldOutAt, restock, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-muted-foreground line-through">{label ?? item}</p>
        {restock && <p className="m-0 break-words text-xs text-muted-foreground">{restock}</p>}
      </div>
      <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-muted tabular-nums">{soldOutAt ? `Sold out ${soldOutAt}` : "Sold out"}</span>
    </div>
  );
});
SoldOutMarkerRow.displayName = "SoldOutMarkerRow";
