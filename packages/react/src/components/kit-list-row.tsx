"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface KitListRowProps extends Base {
  items: { name: string; packed: boolean }[];
}

/** Kit list row. Each item says Packed or To pack. */
export const KitListRow = React.forwardRef<HTMLDivElement, KitListRowProps>(({ items, className, label, ...props }, ref) => {
  const packed = items.filter((it) => it.packed).length;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{label ?? "Kit list"} · {packed} of {items.length} packed</p>
      <ul className="m-0 mt-1 list-none p-0">
        {items.map((it) => <li key={it.name} className="flex items-center gap-3 py-1"><span className="w-0 min-w-0 flex-1 break-words text-sm text-foreground">{it.name}</span><span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", it.packed ? "bg-success/15" : "bg-muted")}>{it.packed ? "Packed" : "To pack"}</span></li>)}
      </ul>
    </div>
  );
});
KitListRow.displayName = "KitListRow";
