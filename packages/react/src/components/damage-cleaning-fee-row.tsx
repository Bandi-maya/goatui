"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DamageCleaningFeeRowProps extends Base {
  /** Damage fee text, for example "$0.00". */
  damage: string;
  /** Cleaning fee text. */
  cleaning: string;
  /** True when a fee has been applied. */
  applied: boolean;
}

/** Damage and cleaning fee row. Says Fees applied or No fees. */
export const DamageCleaningFeeRow = React.forwardRef<HTMLDivElement, DamageCleaningFeeRowProps>(({ damage, cleaning, applied, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-sm font-semibold text-foreground">{label ?? "Damage and cleaning"}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">Damage {damage} · cleaning {cleaning}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", applied ? "bg-warning/20" : "bg-success/15")}>{applied ? "Fees applied" : "No fees"}</span>
    </div>
  );
});
DamageCleaningFeeRow.displayName = "DamageCleaningFeeRow";
