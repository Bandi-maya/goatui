"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DryingCountdownRowProps extends Base {
  /** What is drying, for example "Wood glue". */
  what: string;
  /** Minutes left. The app counts down. */
  minutesLeft: number;
}

const span = (m: number) => { const t = Math.ceil(m); const h = Math.floor(t / 60); const r = t % 60; return h > 0 ? (r ? `${h} h ${r} min` : `${h} h`) : `${t} min`; };

/** Drying or curing countdown row. Says Ready to move on when done. */
export const DryingCountdownRow = React.forwardRef<HTMLDivElement, DryingCountdownRowProps>(({ what, minutesLeft, className, label, ...props }, ref) => {
  const ready = minutesLeft <= 0;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? what}</p>
        <p className="m-0 text-xs text-muted-foreground">{ready ? "Ready to move on" : "Still drying"}</p>
      </div>
      <p className="m-0 shrink-0 text-sm font-bold tabular-nums text-foreground">{ready ? "Dry" : `${span(minutesLeft)} left`}</p>
    </div>
  );
});
DryingCountdownRow.displayName = "DryingCountdownRow";
