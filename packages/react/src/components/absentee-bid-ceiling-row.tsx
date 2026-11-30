"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface AbsenteeBidCeilingRowProps extends Base {
  /** Lot title. */
  lot: string;
  /** Ceiling text, for example "$700". */
  ceiling: string;
  status: "active" | "outbid" | "won";
}

/** Absentee bid ceiling row. Says Active, Outbid or Won. */
export const AbsenteeBidCeilingRow = React.forwardRef<HTMLDivElement, AbsenteeBidCeilingRowProps>(({ lot, ceiling, status, className, label, ...props }, ref) => {
  const names = { active: "Active", outbid: "Outbid", won: "Won" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? lot}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">Ceiling {ceiling}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "won" ? "bg-success/15" : status === "outbid" ? "bg-destructive/15" : "bg-primary/10")}>{names[status]}</span>
    </div>
  );
});
AbsenteeBidCeilingRow.displayName = "AbsenteeBidCeilingRow";
