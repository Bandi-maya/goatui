"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MoveOutDateConfirmRowProps extends Base {
  /** Move out date text. */
  date: string;
  confirmed: boolean;
  onConfirm?: () => void;
}

/** Move out date row. Says Confirmed, or shows a Confirm date button. */
export const MoveOutDateConfirmRow = React.forwardRef<HTMLDivElement, MoveOutDateConfirmRowProps>(({ date, confirmed, onConfirm, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Move out"}</p>
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{date}</p>
      </div>
      {confirmed ? <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-success/15">Confirmed</span> : <button type="button" onClick={onConfirm} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Confirm date</button>}
    </div>
  );
});
MoveOutDateConfirmRow.displayName = "MoveOutDateConfirmRow";
