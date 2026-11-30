"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type MaintenanceState = "ok" | "due" | "overdue";
export interface FilterMaintenanceRowProps extends Base {
  /** Part to service, for example "Sponge". */
  part: string;
  state: MaintenanceState;
  /** When it was last done, for example "Mar 2". */
  lastDone?: string;
  onDone?: () => void;
}

const M: Record<MaintenanceState, { word: string; cls: string }> = { ok: { word: "Clean", cls: "bg-success/15" }, due: { word: "Due", cls: "bg-warning/20" }, overdue: { word: "Overdue", cls: "bg-destructive/15" } };

/** Filter maintenance row with a written state and a Cleaned button. */
export const FilterMaintenanceRow = React.forwardRef<HTMLDivElement, FilterMaintenanceRowProps>(({ part, state, lastDone, onDone, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? part}</p>
      {lastDone && <p className="m-0 text-xs tabular-nums text-muted-foreground">Last cleaned {lastDone}</p>}
    </div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", M[state].cls)}>{M[state].word}</span>
    {onDone && state !== "ok" && <button type="button" onClick={onDone} aria-label={`Mark ${part} cleaned`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Cleaned</button>}
  </div>
));
FilterMaintenanceRow.displayName = "FilterMaintenanceRow";
