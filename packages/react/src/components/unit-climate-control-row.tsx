"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface UnitClimateControlRowProps extends Base {
  climate: "controlled" | "cooled" | "unheated";
  /** Detail text, for example "Held between 10 and 25 degrees". */
  detail?: string;
}

/** Unit climate row. Says Climate controlled, Cooled or Unheated. */
export const UnitClimateControlRow = React.forwardRef<HTMLDivElement, UnitClimateControlRowProps>(({ climate, detail, className, label, ...props }, ref) => {
  const names = { controlled: "Climate controlled", cooled: "Cooled", unheated: "Unheated" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Climate"}</p>
        {detail && <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{detail}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", climate === "controlled" ? "bg-success/15" : climate === "cooled" ? "bg-primary/10" : "bg-muted")}>{names[climate]}</span>
    </div>
  );
});
UnitClimateControlRow.displayName = "UnitClimateControlRow";
