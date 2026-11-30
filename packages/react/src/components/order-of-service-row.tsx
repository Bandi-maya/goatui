"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface OrderOfServiceRowProps extends Base {
  items: { name: string; detail?: string }[];
}

/** Order of service row. A numbered list of items. */
export const OrderOfServiceRow = React.forwardRef<HTMLDivElement, OrderOfServiceRowProps>(({ items, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Order of service"}</p>
      <ol className="m-0 mt-1 list-none p-0">
        {items.map((it, i) => <li key={i} className="flex items-start gap-3 py-1"><span className="w-5 shrink-0 text-xs tabular-nums text-muted-foreground">{i + 1}.</span><span className="w-0 min-w-0 flex-1 break-words text-sm text-foreground">{it.name}{it.detail && <span className="block text-xs text-muted-foreground">{it.detail}</span>}</span></li>)}
      </ol>
    </div>
  );
});
OrderOfServiceRow.displayName = "OrderOfServiceRow";
