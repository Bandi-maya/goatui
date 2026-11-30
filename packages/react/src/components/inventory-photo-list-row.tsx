"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface InventoryPhotoListRowProps extends Base {
  items: { name: string; photos: number }[];
}

/** Inventory photo list row. Lists each item with its photo count. */
export const InventoryPhotoListRow = React.forwardRef<HTMLDivElement, InventoryPhotoListRowProps>(({ items, className, label, ...props }, ref) => {
  const total = items.reduce((n, it) => n + it.photos, 0);
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Inventory photos"} · {total} {total === 1 ? "photo" : "photos"}</p>
      <ul className="m-0 mt-1 list-none p-0">
        {items.map((it) => <li key={it.name} className="flex items-center gap-3 py-1"><span className="w-0 min-w-0 flex-1 break-words text-sm text-foreground">{it.name}</span><span className="shrink-0 text-xs tabular-nums text-muted-foreground">{it.photos} {it.photos === 1 ? "photo" : "photos"}</span></li>)}
      </ul>
    </div>
  );
});
InventoryPhotoListRow.displayName = "InventoryPhotoListRow";
