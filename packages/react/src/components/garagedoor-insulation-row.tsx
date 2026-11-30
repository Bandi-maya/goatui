"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GaragedoorInsulationRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Panel thickness in millimetres. */
  mm: number;
  /** R value of the panel. */
  rValue: number;
}


/** An insulation row. A cut through a panel with a skin each side and a core sized by the thickness, and a line in words (Insulation 40 mm, R 12). Values are props from the desk, nothing is advised. */
const GaragedoorInsulationRow = React.forwardRef<HTMLDivElement, GaragedoorInsulationRowProps>(({ mm, rValue, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-3 text-xs font-bold tabular-nums text-foreground">
        <span className="flex h-12 items-stretch rounded-md border-2 border-foreground" style={{ width: `${Math.max(24, Math.min(160, mm * 2))}px` }}>
          <span className="w-1.5 bg-foreground" /><span className="flex-1 bg-muted" /><span className="w-1.5 bg-foreground" />
        </span>
        <span className="flex flex-col"><span>{`${mm} mm`}</span><span>{`R ${rValue}`}</span></span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Insulation ${mm} mm, R ${rValue}`}</p>
    </div>
  );
});
GaragedoorInsulationRow.displayName = "GaragedoorInsulationRow";

export { GaragedoorInsulationRow };
