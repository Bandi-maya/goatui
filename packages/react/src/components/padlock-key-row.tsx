"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PadlockKeyRowProps extends Base {
  provision: "own" | "supplied" | "forSale";
  /** Detail text, for example "2 keys". */
  detail?: string;
}

/** Padlock and key row. Says Bring your own, Supplied or On sale. */
export const PadlockKeyRow = React.forwardRef<HTMLDivElement, PadlockKeyRowProps>(({ provision, detail, className, label, ...props }, ref) => {
  const names = { own: "Bring your own", supplied: "Supplied", forSale: "On sale" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Padlock and keys"}</p>
        {detail && <p className="m-0 break-words text-xs text-muted-foreground">{detail}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", provision === "supplied" ? "bg-success/15" : provision === "forSale" ? "bg-primary/10" : "bg-muted")}>{names[provision]}</span>
    </div>
  );
});
PadlockKeyRow.displayName = "PadlockKeyRow";
