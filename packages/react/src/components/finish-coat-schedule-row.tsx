"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type CoatStatus = "applied" | "waiting" | "due";
export interface FinishCoatScheduleRowProps extends Base {
  /** Coat number from 1. */
  coat: number;
  product: string;
  status: CoatStatus;
  /** When, for example "Mar 4, 6 pm" or "ready Mar 5". */
  when?: string;
}

const COAT: Record<CoatStatus, { word: string; cls: string }> = { applied: { word: "Applied", cls: "bg-muted" }, waiting: { word: "Drying", cls: "bg-warning/20" }, due: { word: "Ready for coat", cls: "bg-primary/15" } };

/** Finish coat schedule row with a written status. */
export const FinishCoatScheduleRow = React.forwardRef<HTMLDivElement, FinishCoatScheduleRowProps>(({ coat, product, status, when, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">Coat {coat}: {label ?? product}</p>
      {when && <p className="m-0 text-xs tabular-nums text-muted-foreground">{when}</p>}
    </div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", COAT[status].cls)}>{COAT[status].word}</span>
  </div>
));
FinishCoatScheduleRow.displayName = "FinishCoatScheduleRow";
