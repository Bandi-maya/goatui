"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface YardageNeedRowProps extends Base {
  fabric: string;
  /** Yards the pattern asks for at this size. */
  need: number;
  /** Yards on hand, when known. */
  have?: number;
  /** Fabric width text, for example "112 cm wide". */
  width?: string;
}

const yd = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(2).replace(/0$/, "")} yd`;

/** Fabric yardage row. Says Enough or Short by how much. */
export const YardageNeedRow = React.forwardRef<HTMLDivElement, YardageNeedRowProps>(({ fabric, need, have, width, className, label, ...props }, ref) => {
  const short = have === undefined ? 0 : Math.max(0, need - have);
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? fabric}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">Need {yd(need)}{have !== undefined ? `, have ${yd(have)}` : ""}{width ? ` \u00b7 ${width}` : ""}</p>
      </div>
      {have !== undefined && <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold tabular-nums text-foreground", short > 0 ? "bg-warning/20" : "bg-success/15")}>{short > 0 ? `Short ${yd(short)}` : "Enough"}</span>}
    </div>
  );
});
YardageNeedRow.displayName = "YardageNeedRow";
