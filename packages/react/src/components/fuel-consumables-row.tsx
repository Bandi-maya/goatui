"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FuelConsumablesRowProps extends Base {
  item: string;
  /** Fuel or consumable text, for example "Two-stroke mix, 1 litre". */
  detail: string;
  terms: "supplied" | "returnFull" | "charged";
}

/** Fuel and consumables row. Says Supplied, Return full or Charged on return. */
export const FuelConsumablesRow = React.forwardRef<HTMLDivElement, FuelConsumablesRowProps>(({ item, detail, terms, className, label, ...props }, ref) => {
  const names = { supplied: "Supplied", returnFull: "Return full", charged: "Charged on return" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? item}</p>
        <p className="m-0 break-words text-xs text-muted-foreground">{detail}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", terms === "supplied" ? "bg-success/15" : terms === "returnFull" ? "bg-primary/10" : "bg-warning/20")}>{names[terms]}</span>
    </div>
  );
});
FuelConsumablesRow.displayName = "FuelConsumablesRow";
