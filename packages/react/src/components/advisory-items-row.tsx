"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface AdvisoryItemsRowProps extends Base {
  items: { name: string; note?: string }[];
}

/** Advisory items row. Lists each item with a count. */
export const AdvisoryItemsRow = React.forwardRef<HTMLDivElement, AdvisoryItemsRowProps>(({ items, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{label ?? "Advisory items"} · {items.length}</p>
      <ul className="m-0 mt-1 list-none p-0">
        {items.map((it) => <li key={it.name} className="py-1"><p className="m-0 break-words text-sm font-semibold text-foreground">{it.name}</p>{it.note && <p className="m-0 break-words text-xs text-muted-foreground">{it.note}</p>}</li>)}
      </ul>
    </div>
  );
});
AdvisoryItemsRow.displayName = "AdvisoryItemsRow";
