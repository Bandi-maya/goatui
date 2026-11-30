"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SupplyLinkRowProps extends Base {
  supply: string;
  store: string;
  /** Price text, for example "$12.50". */
  price?: string;
  onOpen?: () => void;
}

/** Supply shopping link row. The button opens the store page. */
export const SupplyLinkRow = React.forwardRef<HTMLDivElement, SupplyLinkRowProps>(({ supply, store, price, onOpen, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? supply}</p>
      <p className="m-0 text-xs text-muted-foreground">{store}</p>
    </div>
    {price && <p className="m-0 shrink-0 text-sm font-bold tabular-nums text-foreground">{price}</p>}
    {onOpen && <button type="button" onClick={onOpen} aria-label={`Open ${supply} at ${store}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open</button>}
  </div>
));
SupplyLinkRow.displayName = "SupplyLinkRow";
