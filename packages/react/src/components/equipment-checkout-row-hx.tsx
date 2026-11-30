"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface EquipmentCheckoutRowPropsHx extends Base {
  item: string;
  /** True while someone has it. */
  checkedOut: boolean;
  /** Who holds it. */
  holder?: string;
  onCheckout?: () => void;
  onReturn?: () => void;
}

/** Equipment checkout row. Says In the bin or Checked out to a name. */
export const EquipmentCheckoutRowHx = React.forwardRef<HTMLDivElement, EquipmentCheckoutRowPropsHx>(({ item, checkedOut, holder, onCheckout, onReturn, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? item}</p>
        <p className="m-0 break-words text-xs text-muted-foreground">{checkedOut ? (holder ? `Checked out to ${holder}` : "Checked out") : "In the bin"}</p>
      </div>
      {checkedOut ? (onReturn && <button type="button" onClick={onReturn} aria-label={`Return ${item}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Return</button>) : (onCheckout && <button type="button" onClick={onCheckout} aria-label={`Check out ${item}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Check out</button>)}
    </div>
  );
});
EquipmentCheckoutRowHx.displayName = "EquipmentCheckoutRowHx";
