"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface VanHireAddonRowProps extends Base {
  /** Van name, for example "Small van, 4 hours". */
  van: string;
  /** Price text. */
  price: string;
  added: boolean;
  onAddedChange?: (added: boolean) => void;
}

/** Van hire add-on row with an Add or Remove button. */
export const VanHireAddonRow = React.forwardRef<HTMLDivElement, VanHireAddonRowProps>(({ van, price, added, onAddedChange, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? van}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{added ? "Added, " : ""}{price}</p>
      </div>
      {onAddedChange && <button type="button" aria-pressed={added} onClick={() => onAddedChange(!added)} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{added ? "Remove" : "Add van"}</button>}
    </div>
  );
});
VanHireAddonRow.displayName = "VanHireAddonRow";
