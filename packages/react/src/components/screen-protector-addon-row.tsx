"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ScreenProtectorAddonRowProps extends Base {
  name: string;
  /** Price text, for example "$9". */
  price: string;
  added: boolean;
  onAddedChange: (added: boolean) => void;
}

/** Add-on row with a switch. Says Added or Not added. */
export const ScreenProtectorAddonRow = React.forwardRef<HTMLDivElement, ScreenProtectorAddonRowProps>(({ name, price, added, onAddedChange, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? name}</p>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{price} {"\u00b7"} {added ? "Added" : "Not added"}</p>
    </div>
    <button type="button" role="switch" aria-checked={added} aria-label={`Add ${name}`} onClick={() => onAddedChange(!added)} className={cn("relative h-6 w-11 shrink-0 appearance-none rounded-full border-0 p-0 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", added ? "bg-primary" : "bg-muted")}>
      <span aria-hidden className={cn("absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-card shadow transition-transform motion-reduce:transition-none", added ? "translate-x-5" : "translate-x-0")} />
    </button>
  </div>
));
ScreenProtectorAddonRow.displayName = "ScreenProtectorAddonRow";
