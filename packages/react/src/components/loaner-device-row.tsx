"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LoanerDeviceRowProps extends Base {
  model: string;
  /** Who has it, when lent out. */
  borrower?: string;
  /** Date due back, as text. */
  dueBack?: string;
  onReturned?: () => void;
}

/** Loaner phone row. Says Lent out or Available. */
export const LoanerDeviceRow = React.forwardRef<HTMLDivElement, LoanerDeviceRowProps>(({ model, borrower, dueBack, onReturned, className, label, ...props }, ref) => {
  const out = Boolean(borrower);
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? model}</p>
        {out && <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{borrower}{dueBack ? ` \u00b7 due back ${dueBack}` : ""}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", out ? "bg-warning/20" : "bg-success/15")}>{out ? "Lent out" : "Available"}</span>
      {out && onReturned && <button type="button" onClick={onReturned} aria-label={`Mark ${model} returned`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Returned</button>}
    </div>
  );
});
LoanerDeviceRow.displayName = "LoanerDeviceRow";
