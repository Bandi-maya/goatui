"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WelcomeBasketNoteRowProps extends Base {
  /** Basket items. */
  items: string[];
  included: boolean;
}

/** Welcome basket row. Says Included or Not included. */
export const WelcomeBasketNoteRow = React.forwardRef<HTMLDivElement, WelcomeBasketNoteRowProps>(({ items, included, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Welcome basket"}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{items.join(", ")}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", included ? "bg-success/15" : "bg-muted")}>{included ? "Included" : "Not included"}</span>
    </div>
  );
});
WelcomeBasketNoteRow.displayName = "WelcomeBasketNoteRow";
